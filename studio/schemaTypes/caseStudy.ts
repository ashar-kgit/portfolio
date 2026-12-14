import { defineArrayMember, defineField, defineType } from 'sanity';
import { figureList } from './figure';

// Words that would de-anonymise a case study. Client/agency names are NOT kept in this public
// repo: list them in SANITY_STUDIO_BANNED_TERMS (comma-separated) in studio/.env.
const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const BANNED = [
  /\blogo\b/i,
  ...(process.env.SANITY_STUDIO_BANNED_TERMS ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => new RegExp(escape(t), 'i')),
];
const anonymised = (v: unknown) =>
  typeof v === 'string' && BANNED.some((re) => re.test(v)) ? 'Keep case studies anonymised: sector + region only.' : true;

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case study',
  type: 'document',
  groups: [
    { name: 'card', title: 'Card', default: true },
    { name: 'story', title: 'Story' },
    { name: 'proof', title: 'Proof' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'card', validation: (r) => r.required().max(80).custom(anonymised) }),
    defineField({ name: 'slug', type: 'slug', group: 'card', options: { source: 'title', maxLength: 64 }, validation: (r) => r.required() }),
    defineField({ name: 'order', type: 'number', group: 'card', validation: (r) => r.required().integer().min(1) }),
    defineField({
      name: 'sector',
      type: 'string',
      group: 'card',
      description: 'Sector only, e.g. "Travel operator". Never the client name.',
      validation: (r) => r.required().custom(anonymised),
    }),
    defineField({ name: 'region', type: 'string', group: 'card', description: 'e.g. UK', validation: (r) => r.required() }),
    defineField({ name: 'kind', title: 'Type', type: 'string', group: 'card', description: 'e.g. Migration, Landing pages, AI tool' }),
    defineField({ name: 'role', title: 'My role', type: 'string', group: 'card' }),
    defineField({ name: 'summary', type: 'text', rows: 3, group: 'card', validation: (r) => r.required().max(240).custom(anonymised) }),
    defineField({ name: 'stack', type: 'array', group: 'card', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({
      name: 'pipeline',
      title: 'Pipeline steps',
      description: 'Drawn as a step diagram instead of screenshots of client sites.',
      type: 'array',
      group: 'story',
      of: [defineArrayMember({ type: 'string' })],
      validation: (r) => r.min(2).max(8),
    }),
    defineField({ name: 'problem', type: 'caseBody', group: 'story', validation: (r) => r.required() }),
    defineField({ name: 'approach', title: 'What I did', type: 'caseBody', group: 'story', validation: (r) => r.required() }),
    defineField({ name: 'decisions', title: 'Decisions and trade-offs', type: 'caseBody', group: 'story' }),
    defineField({ name: 'verification', title: 'How it was checked', type: 'caseBody', group: 'proof', validation: (r) => r.required() }),
    defineField({ name: 'outcome', type: 'caseBody', group: 'proof', validation: (r) => r.required() }),
    defineField({
      name: 'metrics',
      type: 'array',
      group: 'proof',
      description: 'Real numbers only. Values starting with "TODO" are hidden on the live site.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'metric',
          fields: [
            defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'value', type: 'string', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        }),
      ],
    }),
    defineField({
      name: 'links',
      title: 'Public repos',
      type: 'array',
      group: 'proof',
      description: 'Public code that rebuilds a technique from scratch. Never client repos.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'repoLink',
          fields: [
            defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'url', type: 'url', validation: (r) => r.required().uri({ scheme: ['https'] }) }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({ name: 'shortTitle', type: 'string', group: 'card', description: 'One line on the home page.', validation: (r) => r.max(40) }),
    defineField({ name: 'shortSummary', type: 'string', group: 'card', validation: (r) => r.max(90) }),
    defineField({
      name: 'headline',
      type: 'object',
      group: 'card',
      fields: [defineField({ name: 'value', type: 'string' }), defineField({ name: 'label', type: 'string' })],
    }),
    { ...figureList(), group: 'proof' },
  ],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'title', sector: 'sector', region: 'region', order: 'order' },
    prepare: ({ title, sector, region, order }) => ({ title: `${String(order ?? '').padStart(2, '0')} · ${title}`, subtitle: `${sector} · ${region}` }),
  },
});
