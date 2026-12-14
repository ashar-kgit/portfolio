import { defineArrayMember, defineField, defineType } from 'sanity';

/** One charted number. `display` is the text shown; the other fields draw the graphic. */
export const figure = defineType({
  name: 'figure',
  title: 'Figure',
  type: 'object',
  fields: [
    defineField({
      name: 'kind',
      type: 'string',
      options: { list: ['compare', 'position', 'range', 'ring', 'limit', 'stat'] },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'display', title: 'Shown value', type: 'string', validation: (r) => r.required() }),
    ...['from', 'to', 'value', 'max', 'limit'].map((name) => defineField({ name, type: 'number' })),
    ...['fromLabel', 'toLabel', 'limitLabel', 'period', 'note'].map((name) => defineField({ name, type: 'string' })),
    defineField({ name: 'indexed', title: 'Draw as index (earlier = 100)', type: 'boolean' }),
    defineField({ name: 'ga', title: 'From GA4 / Search Console', type: 'boolean' }),
  ],
  preview: { select: { title: 'display', subtitle: 'label' } },
});

export const figureList = () =>
  defineField({ name: 'figures', title: 'Figures (charted)', type: 'array', of: [defineArrayMember({ type: 'figure' })] });

export const result = defineType({
  name: 'result',
  title: 'Result (no case study)',
  type: 'document',
  fields: [
    defineField({ name: 'order', type: 'number', validation: (r) => r.required() }),
    defineField({ name: 'sector', type: 'string', description: 'Sector only, never the client name.', validation: (r) => r.required() }),
    defineField({ name: 'summary', type: 'string', validation: (r) => r.required() }),
    figureList(),
  ],
  preview: { select: { title: 'sector', subtitle: 'summary' } },
});
