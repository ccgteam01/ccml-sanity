import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'pageBanner',
  title: 'Page Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'page',
      title: 'Page',
      type: 'string',
      description: 'Which page these banner images belong to',
      options: {
        list: [
          {title: 'Courses', value: 'courses'},
          {title: 'Lectures', value: 'lectures'},
          {title: 'Seminars', value: 'seminars'},
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      description: 'Shown as a rotating hero background',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
  ],
  preview: {select: {title: 'page'}},
})
