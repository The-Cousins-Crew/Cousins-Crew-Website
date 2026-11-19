export const projectTypes = ['New product or app', 'New website', 'Website redesign', 'New brand identity', 'Online store', 'Campaign or content', 'Something else'];

export const budgetOptions = ['Under $5k', '$5k – $15k', '$15k – $40k', '$40k+', 'Not sure yet'];

export const timelineOptions = ['As soon as possible', 'Within 1 month', '1 – 3 months', '3 – 6 months', 'Flexible'];

export const inquiryFieldOrder = ['name', 'email', 'company', 'projectType', 'services', 'description', 'budget', 'timeline', 'references', 'attachments', 'consent'] as const;

export const attachmentRules = { maxFiles: 3, maxSizeMb: 10, accept: '.pdf,.png,.jpg,.jpeg,.doc,.docx,.key,.ppt,.pptx' };