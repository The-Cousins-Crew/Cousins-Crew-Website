import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Paperclip, RotateCcw, X } from 'lucide-react';
import { attachmentRules, budgetOptions, projectTypes, timelineOptions } from '../../data/inquiry';
import { services } from '../../data/services';
import { Input } from '../Input';
import { Textarea } from '../Textarea';
import { Checkbox } from '../Checkbox';
import { ArrowButton } from '../ui/ArrowButton';
import { SparkMark } from '../ui/SparkMark';
import { FormField } from './FormField';
import { useInquiryForm } from './useInquiryForm';
import { InquiryField } from '../../types/inquiry';

const control =
'h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground hover:border-foreground/40 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 aria-[invalid=true]:border-destructive';

export function InquiryForm() {
  const form = useInquiryForm();
  const { values, errorFor, setField, touch } = form;
  const fileInput = useRef<HTMLInputElement>(null);

  const describe = (key: InquiryField, hasHint = false) =>
  [errorFor(key) ? `field-${key}-error` : '', hasHint ? `field-${key}-hint` : ''].filter(Boolean).join(' ') || undefined;

  if (form.status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[520px] flex-col items-start justify-center rounded-[24px] border border-border bg-card p-8 md:p-12"
        role="status">
        
        <span className="grid h-14 w-14 place-items-center rounded-full bg-brand text-ink">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-8 text-4xl font-medium tracking-[-0.04em]">Thanks, {values.name.split(' ')[0] || 'friend'}.</h2>
        <p className="mt-4 max-w-md text-muted-foreground">
          Your inquiry is in. The crew will review your brief and reply to <span className="text-foreground">{values.email}</span> with next steps.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ArrowButton onClick={form.reset} variant="outline">
            Send another inquiry
          </ArrowButton>
          <ArrowButton to="/projects" variant="brand">
            Browse our work
          </ArrowButton>
        </div>
      </motion.div>);

  }

  return (
    <form onSubmit={form.submit} noValidate className="rounded-[24px] border border-border bg-card p-6 md:p-10" aria-describedby="form-required-note">
      <p id="form-required-note" className="mb-8 text-xs text-muted-foreground">
        All fields are required unless marked optional.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField id="field-name" label="Name" error={errorFor('name')}>
          <Input
            id="field-name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setField('name', e.target.value)}
            onBlur={() => touch('name')}
            aria-invalid={Boolean(errorFor('name'))}
            aria-describedby={describe('name')}
            className={control}
            placeholder="Your full name" />
          
        </FormField>
        <FormField id="field-email" label="Email" error={errorFor('email')}>
          <Input
            id="field-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setField('email', e.target.value)}
            onBlur={() => touch('email')}
            aria-invalid={Boolean(errorFor('email'))}
            aria-describedby={describe('email')}
            className={control}
            placeholder="name@company.com" />
          
        </FormField>
        <FormField id="field-company" label="Company" optional>
          <Input
            id="field-company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => setField('company', e.target.value)}
            className={control}
            placeholder="Company or organisation" />
          
        </FormField>
        <FormField id="field-projectType" label="Project type" error={errorFor('projectType')}>
          <div className="relative">
            <select
              id="field-projectType"
              value={values.projectType}
              onChange={(e) => setField('projectType', e.target.value)}
              onBlur={() => touch('projectType')}
              aria-invalid={Boolean(errorFor('projectType'))}
              aria-describedby={describe('projectType')}
              className={`${control} appearance-none pr-10`}>
              
              <option value="">Select a project type</option>
              {projectTypes.map((t) =>
              <option key={t} value={t}>
                  {t}
                </option>
              )}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </div>
        </FormField>
      </div>

      <FormField id="field-services" label="Services required" error={errorFor('services')} asGroup className="mt-8">
        <div role="group" aria-labelledby="field-services-label" aria-describedby={describe('services')} className="flex flex-wrap gap-2">
          {services.map((s, i) => {
            const selected = values.services.includes(s.title);
            return (
              <button
                key={s.slug}
                id={i === 0 ? 'field-services' : undefined}
                type="button"
                aria-pressed={selected}
                onClick={() => form.toggleService(s.title)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition-all duration-200 active:scale-[0.97] ${
                selected ? 'border-foreground bg-foreground text-background' : 'border-input hover:border-foreground/50'}`
                }>
                
                <span className={`grid h-4 w-4 place-items-center rounded-full border ${selected ? 'border-brand bg-brand text-ink' : 'border-current opacity-40'}`}>
                  {selected && <Check className="h-3 w-3" aria-hidden="true" />}
                </span>
                {s.title}
              </button>);

          })}
        </div>
      </FormField>

      <FormField id="field-description" label="Project description" hint="Goals, audience, what exists today and what success looks like." error={errorFor('description')} className="mt-8">
        <Textarea
          id="field-description"
          rows={5}
          value={values.description}
          onChange={(e) => setField('description', e.target.value)}
          onBlur={() => touch('description')}
          aria-invalid={Boolean(errorFor('description'))}
          aria-describedby={describe('description', true)}
          className={`${control} h-auto min-h-[140px] py-3`}
          placeholder="Tell us about your idea…" />
        
        <p className="mt-1 text-right text-xs tabular-nums text-muted-foreground">{values.description.trim().length} characters</p>
      </FormField>

      <FormField id="field-budget" label="Budget" error={errorFor('budget')} asGroup className="mt-6">
        <div role="radiogroup" aria-labelledby="field-budget-label" aria-describedby={describe('budget')} className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {budgetOptions.map((b, i) => {
            const selected = values.budget === b;
            return (
              <button
                key={b}
                id={i === 0 ? 'field-budget' : undefined}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setField('budget', b);
                  touch('budget');
                }}
                className={`rounded-xl border px-3 py-3 text-sm transition-all duration-200 active:scale-[0.97] ${
                selected ? 'border-brand bg-brand/10 font-medium text-foreground ring-1 ring-brand' : 'border-input hover:border-foreground/50'}`
                }>
                
                {b}
              </button>);

          })}
        </div>
      </FormField>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <FormField id="field-timeline" label="Timeline" error={errorFor('timeline')}>
          <div className="relative">
            <select
              id="field-timeline"
              value={values.timeline}
              onChange={(e) => setField('timeline', e.target.value)}
              onBlur={() => touch('timeline')}
              aria-invalid={Boolean(errorFor('timeline'))}
              aria-describedby={describe('timeline')}
              className={`${control} appearance-none pr-10`}>
              
              <option value="">Select a timeline</option>
              {timelineOptions.map((t) =>
              <option key={t} value={t}>
                  {t}
                </option>
              )}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </div>
        </FormField>
        <FormField id="field-references" label="Reference links" optional hint="Separate multiple links with commas." error={errorFor('references')}>
          <Input
            id="field-references"
            value={values.references}
            onChange={(e) => setField('references', e.target.value)}
            onBlur={() => touch('references')}
            aria-invalid={Boolean(errorFor('references'))}
            aria-describedby={describe('references', true)}
            className={control}
            placeholder="https://…" />
          
        </FormField>
      </div>

      <FormField id="field-attachments" label="Attachments" optional hint={`Up to ${attachmentRules.maxFiles} files, ${attachmentRules.maxSizeMb}MB each.`} error={errorFor('attachments')} asGroup className="mt-8">
        <input
          ref={fileInput}
          type="file"
          multiple
          accept={attachmentRules.accept}
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            form.addFiles(e.target.files);
            e.target.value = '';
          }} />
        
        <button
          id="field-attachments"
          type="button"
          onClick={() => fileInput.current?.click()}
          aria-describedby="field-attachments-hint"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-input px-4 py-5 text-sm text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground">
          
          <Paperclip className="h-4 w-4" aria-hidden="true" /> Add files
        </button>
        {form.files.length > 0 &&
        <ul className="mt-3 space-y-2">
            {form.files.map((f) =>
          <li key={f.name} className="flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-sm">
                <span className="truncate">{f.name}</span>
                <button type="button" onClick={() => form.removeFile(f.name)} aria-label={`Remove ${f.name}`} className="ml-3 grid h-7 w-7 place-items-center rounded-full hover:bg-background">
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
          )}
          </ul>
        }
      </FormField>

      <div className="mt-8">
        <div className="flex items-start gap-3">
          <Checkbox
            id="field-consent"
            checked={values.consent}
            onCheckedChange={(checked) => {
              setField('consent', checked === true);
              touch('consent');
            }}
            aria-invalid={Boolean(errorFor('consent'))}
            aria-describedby={describe('consent')}
            className="mt-0.5" />
          
          <label htmlFor="field-consent" className="text-sm leading-snug text-muted-foreground">
            I agree to TCC storing my details to respond to this inquiry, as described in the{' '}
            <Link to="/privacy-policy" className="text-foreground underline underline-offset-4">
              privacy policy
            </Link>
            .
          </label>
        </div>
        <AnimatePresence>
          {errorFor('consent') &&
          <motion.p id="field-consent-error" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 text-xs font-medium text-destructive">
              {errorFor('consent')}
            </motion.p>
          }
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {form.status === 'error' &&
        <motion.div
          role="alert"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm">
          
            <span>Something went wrong sending your inquiry. Please check your connection and try again.</span>
            <button type="submit" className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Retry
            </button>
          </motion.div>
        }
      </AnimatePresence>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <SparkMark className="h-3 w-3 text-brand" />
          {form.submitAttempted && form.errorCount > 0 ? `${form.errorCount} field${form.errorCount > 1 ? 's' : ''} need attention` : 'We reply to every inquiry.'}
        </p>
        <ArrowButton type="submit" variant="brand" loading={form.status === 'submitting'}>
          {form.status === 'submitting' ? 'Sending…' : 'Send inquiry'}
        </ArrowButton>
      </div>
    </form>);

}