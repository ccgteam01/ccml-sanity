import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'researchArea',
  title: 'Research Area',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'description', title: 'Description', type: 'text'}),
    defineField({name: 'focusAreas', title: 'Focus Areas', type: 'array', of: [{type: 'string'}]}),
    defineField({
      name: 'publications',
      title: 'Relevant Papers',
      type: 'array',
      description: 'Pick the papers to show for this area. Leave empty to auto-match by keyword.',
      of: [{type: 'reference', to: [{type: 'publication'}]}],
    }),
    defineField({name: 'icon', title: 'Icon Name', type: 'string', description: 'Lucide icon name: Atom, FlaskConical, Leaf, BrainCircuit'}),
    defineField({name: 'order', title: 'Order', type: 'number'}),
  ],
})
