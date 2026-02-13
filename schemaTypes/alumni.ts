import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'alumni',
  title: 'Alumni',
  type: 'document',
  fields: [
    defineField({name: 'no', title: 'Sr. No.', type: 'number', validation: Rule => Rule.required()}),
    defineField({name: 'name', title: 'Name', type: 'string', validation: Rule => Rule.required()}),
    defineField({name: 'position', title: 'Currently Placed', type: 'text'}),
    defineField({name: 'award', title: 'Awards', type: 'text'}),
  ],
})
