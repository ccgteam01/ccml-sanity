import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'publication',
  title: 'Publication',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'authors', title: 'Authors', type: 'string'}),
    defineField({name: 'journal', title: 'Journal', type: 'string'}),
    defineField({name: 'volume', title: 'Volume', type: 'string'}),
    defineField({name: 'pages', title: 'Pages', type: 'string'}),
    defineField({name: 'doi', title: 'DOI', type: 'string'}),
    defineField({name: 'year', title: 'Year', type: 'number'}),
    defineField({name: 'featured', title: 'Featured', type: 'boolean', initialValue: false}),
    defineField({
      name: 'themes',
      title: 'Research Themes',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'theme'}]}],
    }),
    defineField({
      name: 'researchAreas',
      title: 'Research Areas',
      type: 'array',
      description: 'Specific Research area(s) this paper belongs to',
      of: [{type: 'reference', to: [{type: 'researchArea'}]}],
    }),
    defineField({name: 'image', title: 'Image', type: 'image', options: {hotspot: true}}),
    defineField({name: 'graphicalAbstractUrl', title: 'Graphical Abstract URL', type: 'url'}),
    defineField({name: 'pdfUrl', title: 'PDF URL', type: 'url'}),
  ],
})
