import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'hardware',
  title: 'Hardware',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'link', title: 'Link', type: 'url'}),
  ],
})
