export const editableSchemas = [
  { name: 'product', title: 'Products', type: 'document', fields: [{ name: 'title', type: 'string' }, { name: 'slug', type: 'slug' }, { name: 'overview', type: 'text' }, { name: 'seo', type: 'object' }] },
  { name: 'service', title: 'Services', type: 'document', fields: [{ name: 'title', type: 'string' }, { name: 'slug', type: 'slug' }, { name: 'overview', type: 'text' }] },
  { name: 'industry', title: 'Industries', type: 'document', fields: [{ name: 'title', type: 'string' }, { name: 'slug', type: 'slug' }, { name: 'challenges', type: 'array', of: [{ type: 'string' }] }] },
  { name: 'quoteSubmission', title: 'Quote Submissions', type: 'document', fields: [{ name: 'name', type: 'string' }, { name: 'company', type: 'string' }, { name: 'email', type: 'string' }, { name: 'projectDetails', type: 'text' }] },
];
