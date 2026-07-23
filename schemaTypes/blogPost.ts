import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Heading', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL for the article, e.g. /about-me/my-journey',
      options: {source: 'title', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({name: 'image', title: 'Cover Image', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'body',
      title: 'Summary',
      type: 'text',
      description: 'Short summary shown on the card',
    }),
    defineField({
      name: 'content',
      title: 'Article',
      type: 'array',
      description: 'The full article — headings, paragraphs, images',
      of: [{type: 'block'}, {type: 'image', options: {hotspot: true}}],
    }),
    defineField({name: 'order', title: 'Order', type: 'number', description: 'Lower shows first', initialValue: 0}),
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', media: 'image'}},
})
