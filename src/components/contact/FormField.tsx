import React, { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { Label } from '../Label';

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
  asGroup?: boolean;
};

export function FormField({ id, label, error, hint, optional, children, className = '', asGroup = false }: FormFieldProps) {
  const labelContent =
  <>
      {label}
      {optional && <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span>}
    </>;


  return (
    <div className={className}>
      {asGroup ?
      <p id={`${id}-label`} className="text-sm font-medium">
          {labelContent}
        </p> :

      <Label htmlFor={id} className="text-sm font-medium">
          {labelContent}
        </Label>
      }
      {hint &&
      <p id={`${id}-hint`} className="mt-1 text-xs text-muted-foreground">
          {hint}
        </p>
      }
      <div className="mt-2">{children}</div>
      <AnimatePresence initial={false}>
        {error &&
        <motion.p
          id={`${id}-error`}
          role="alert"
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-destructive">
          
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {error}
          </motion.p>
        }
      </AnimatePresence>
    </div>);

}