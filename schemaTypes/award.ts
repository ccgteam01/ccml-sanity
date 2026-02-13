import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'award',
  title: 'Award & Distinction',
  type: 'document',
  fields: [
    defineField({name: 'text', title: 'Award Text', type: 'text', validation: Rule => Rule.required()}),
    defineField({name: 'year', title: 'Year', type: 'number'}),
    defineField({name: 'order', title: 'Order', type: 'number'}),
  ],
})
