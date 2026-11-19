import { FormEvent, useMemo, useState } from 'react';
import { attachmentRules, inquiryFieldOrder } from '../../data/inquiry';
import { InquiryErrors, InquiryField, InquiryValues, SubmitStatus } from '../../types/inquiry';
import { validateInquiry } from '../../utils/validation';

const initialValues: InquiryValues = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  services: [],
  description: '',
  budget: '',
  timeline: '',
  references: '',
  consent: false
};

export function useInquiryForm() {
  const [values, setValues] = useState<InquiryValues>(initialValues);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string>('');
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const errors = useMemo<InquiryErrors>(() => {
    const e = validateInquiry(values);
    if (fileError) e.attachments = fileError;
    return e;
  }, [values, fileError]);

  const errorFor = (key: InquiryField) => touched[key] || submitAttempted ? errors[key] : undefined;

  const setField = <K extends keyof InquiryValues,>(key: K, value: InquiryValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (status === 'error') setStatus('idle');
  };

  const touch = (key: InquiryField) => setTouched((t) => ({ ...t, [key]: true }));

  const toggleService = (service: string) => {
    setValues((v) => ({
      ...v,
      services: v.services.includes(service) ? v.services.filter((s) => s !== service) : [...v.services, service]
    }));
    touch('services');
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const tooBig = incoming.find((f) => f.size > attachmentRules.maxSizeMb * 1024 * 1024);
    if (tooBig) {
      setFileError(`“${tooBig.name}” is larger than ${attachmentRules.maxSizeMb}MB.`);
      return;
    }
    const next = [...files, ...incoming].slice(0, attachmentRules.maxFiles);
    setFileError(files.length + incoming.length > attachmentRules.maxFiles ? `You can attach up to ${attachmentRules.maxFiles} files.` : '');
    setFiles(next);
  };

  const removeFile = (name: string) => {
    setFiles((f) => f.filter((file) => file.name !== name));
    setFileError('');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const firstInvalid = inquiryFieldOrder.find((key) => errors[key]);
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }
    setStatus('submitting');
    await new Promise((r) => window.setTimeout(r, 1600));
    // No backend is connected: offline or a description containing "#fail" simulates a failed request.
    if (!navigator.onLine || values.description.toLowerCase().includes('#fail')) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  const reset = () => {
    setValues(initialValues);
    setFiles([]);
    setFileError('');
    setTouched({});
    setSubmitAttempted(false);
    setStatus('idle');
  };

  return { values, files, status, errorFor, setField, touch, toggleService, addFiles, removeFile, submit, reset, errorCount: Object.keys(errors).length, submitAttempted };
}