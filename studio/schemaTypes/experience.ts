import { defineField, defineType } from 'sanity';

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({ name: 'order', type: 'number', validation: (r) => r.required() }),
    defineField({ name: 'period', type: 'string', description: 'e.g. May 2025 – now', validation: (r) => r.required() }),
    defineField({ name: 'role', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'org', title: 'Organisation (anonymised)', type: 'string', description: 'Shown on the site, e.g. "UK digital marketing agency".', validation: (r) => r.required() }),
    defineField({
      name: 'orgConfirmedName',
      title: 'Organisation real name',
      type: 'string',
      description: 'Only shown when "Name GroundAI" is switched on in Site settings.',
    }),
    defineField({ name: 'mode', type: 'string', description: 'e.g. Full-time, remote' }),
    defineField({ name: 'summary', type: 'text', rows: 3 }),
  ],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'role', subtitle: 'period' } },
});
