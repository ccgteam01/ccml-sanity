import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'software',
  title: 'Software',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'version', title: 'Version', type: 'string'}),
  ],
})
