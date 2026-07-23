import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'homepage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({name: 'profRole', title: 'Professor Role (eyebrow)', type: 'string'}),
    defineField({name: 'profName', title: 'Professor Name', type: 'string'}),
    defineField({
      name: 'profAffiliations',
      title: 'Affiliations line',
      type: 'text',
      rows: 2,
      description: 'e.g. Department of Chemistry, IIT Bombay · Convenor, HPC @ IITB · Associate Faculty, C-MInDS',
    }),
    defineField({name: 'profBio', title: 'Bio paragraph', type: 'text', rows: 5}),
    defineField({name: 'profImage', title: 'Professor Photo', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'researchHighlights',
      title: 'Research Highlights',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'pedagogyHighlights',
      title: 'Pedagogy Highlights',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'publicationsTotal',
      title: 'Total Publications (Publications page label)',
      type: 'number',
      description: 'Shown as "Selected list from a total of N publications"',
    }),
    defineField({name: 'googleScholarUrl', title: 'Google Scholar URL', type: 'url'}),
  ],
  preview: {prepare: () => ({title: 'Home Page'})},
})
