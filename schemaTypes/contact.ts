import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'contact',
  title: 'Contact Page',
  type: 'document',
  fields: [
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'address', title: 'Address', type: 'text', rows: 4, description: 'One line per row'}),
    defineField({name: 'googleScholarUrl', title: 'Google Scholar URL', type: 'url'}),
    defineField({name: 'githubUrl', title: 'GitHub URL', type: 'url'}),
    defineField({name: 'officialWebsiteUrl', title: 'Official Website URL', type: 'url'}),
    defineField({name: 'mapEmbedUrl', title: 'Google Maps Embed URL', type: 'url', description: 'The src URL from a Google Maps "Embed a map" iframe'}),
    defineField({name: 'joinTitle', title: 'Join Section Title', type: 'string'}),
    defineField({name: 'joinDescription', title: 'Join Section Description', type: 'text', rows: 3}),
    defineField({
      name: 'opportunities',
      title: 'Open Positions',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'icon', title: 'Icon', type: 'string', options: {list: ['GraduationCap', 'Microscope', 'BookOpen']}},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text', rows: 2},
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        },
      ],
    }),
    defineField({name: 'applyEmail', title: 'How to Apply — Email', type: 'string'}),
  ],
  preview: {prepare: () => ({title: 'Contact Page'})},
})
