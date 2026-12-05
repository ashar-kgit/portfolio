import { defineArrayMember, defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'headline', type: 'string', description: 'Segments separated by " | " are stacked in the hero.', validation: (r) => r.required() }),
    defineField({ name: 'intro', type: 'text', rows: 4 }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'overlap', title: 'Time-zone overlap', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'availability', type: 'string' }),
    defineField({ name: 'yearsFrontEnd', type: 'string' }),
    defineField({ name: 'yearsDesign', type: 'string' }),
    defineField({ name: 'email', type: 'string', validation: (r) => r.required().email() }),
    defineField({ name: 'linkedin', type: 'url' }),
    defineField({ name: 'github', type: 'url' }),
    defineField({ name: 'cvUrl', title: 'CV URL', type: 'string', description: 'Path or URL of the downloadable CV PDF.' }),
    defineField({
      name: 'showGroundAI',
      title: 'Name GroundAI',
      type: 'boolean',
      initialValue: false,
      description: 'Off: the experience entry says "AI SaaS startup". On: it uses the real name.',
    }),
    defineField({
      name: 'skills',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'skillGroup',
          fields: [
            defineField({ name: 'group', type: 'string' }),
            defineField({ name: 'items', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
          ],
          preview: { select: { title: 'group' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
