import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'album',
  title: 'Album',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Album Title', type: 'string', validation: Rule => Rule.required()}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'photos', title: 'Photos', type: 'array', of: [{type: 'image', options: {hotspot: true}}], validation: Rule => Rule.min(1)}),
    defineField({name: 'order', title: 'Order', type: 'number'}),
  ],
})
