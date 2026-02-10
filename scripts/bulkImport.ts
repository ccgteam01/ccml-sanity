import {createClient} from '@sanity/client'

const client = createClient({
  projectId: 'your-project-id',
  dataset: 'production',
  useCdn: false,
  token: 'your-token-with-write-access',
  apiVersion: '2024-01-01',
})

const galleryItems = [
  {caption: 'Item 1', order: 1},
  {caption: 'Item 2', order: 2},
  {caption: 'Item 3', order: 3},
]

async function bulkCreate() {
  const transaction = client.transaction()
  
  galleryItems.forEach((item) => {
    transaction.create({
      _type: 'galleryItem',
      ...item,
    })
  })
  
  await transaction.commit()
  console.log(`Created ${galleryItems.length} gallery items`)
}

bulkCreate()
