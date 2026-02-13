import {createClient} from '@sanity/client'

const client = createClient({
  projectId: 'your-project-id',
  dataset: 'production',
  useCdn: false,
  token: 'your-token',
  apiVersion: '2024-01-01',
})

async function migrateContact() {
  await client.create({
    _type: 'contactInfo',
    email: 'sunoj@chem.iitb.ac.in',
    address: 'CCML Group (Prof. R. B. Sunoj)\nDepartment of Chemistry, 3rd Floor, Room 418-A\nIndian Institute of Technology Bombay\nPowai, Mumbai 400076, India',
    googleScholarUrl: 'https://scholar.google.com/citations?user=hboZd1AAAAAJ&hl=en',
    githubUrl: 'https://github.com/Sunojlab',
    officialWebsiteUrl: 'https://www.chem.iitb.ac.in/~sunoj/',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d426.0536574630531!2d72.9174189614062!3d19.130447145577058!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7f46befb6e3%3A0xedc173862dc9f4e3!2sDepartment%20of%20Chemistry%2C%20IIT%20Bombay!5e0!3m2!1sen!2sin!4v1770665742966!5m2!1sen!2sin',
  })
  console.log('Contact info migrated!')
}

migrateContact().catch(console.error)
