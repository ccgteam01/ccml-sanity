import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'generalResearch',
  title: 'General Research',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
    }),
  ],
})
