import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'theme',
  title: 'Research Theme',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'color',
      title: 'Color',
      type: 'string',
      description: 'Badge color used on the Publications page',
      options: {
        list: [
          {title: 'Blue', value: 'blue'},
          {title: 'Purple', value: 'purple'},
          {title: 'Green', value: 'green'},
          {title: 'Amber', value: 'amber'},
          {title: 'Cyan', value: 'cyan'},
          {title: 'Rose', value: 'rose'},
          {title: 'Indigo', value: 'indigo'},
        ],
        layout: 'dropdown',
      },
      initialValue: 'blue',
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers show first in the filter bar',
      initialValue: 0,
    }),
  ],
  orderings: [
    {title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', subtitle: 'color'},
  },
})
