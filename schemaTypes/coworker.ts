import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'coworker',
  title: 'Co-Worker',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', validation: Rule => Rule.required()}),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {list: ['graduate', 'undergraduate']},
      validation: Rule => Rule.required()
    }),
    defineField({name: 'bsc', title: 'B.Sc.', type: 'string'}),
    defineField({name: 'msc', title: 'M.Sc.', type: 'string'}),
    defineField({name: 'degree', title: 'Degree (for undergrads)', type: 'string'}),
    defineField({name: 'research', title: 'Research Interest', type: 'text'}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}}),
    defineField({name: 'order', title: 'Order', type: 'number'}),
  ],
})
