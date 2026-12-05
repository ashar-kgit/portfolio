import { defineArrayMember, defineType } from 'sanity';

/** Case-study body text: paragraphs, bullets, bold, inline code, links. No headings: the page supplies them. */
export const caseBody = defineType({
  name: 'caseBody',
  title: 'Body',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [{ title: 'Bullet', value: 'bullet' }],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Code', value: 'code' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [{ name: 'href', type: 'url', validation: (r) => r.required().uri({ scheme: ['https', 'mailto'] }) }],
          },
        ],
      },
    }),
  ],
});
