export type InquiryValues = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  services: string[];
  description: string;
  budget: string;
  timeline: string;
  references: string;
  consent: boolean;
};

export type InquiryField = keyof InquiryValues | 'attachments';

export type InquiryErrors = Partial<Record<InquiryField, string>>;

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';