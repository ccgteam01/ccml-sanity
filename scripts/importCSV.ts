import {createClient} from '@sanity/client'
import * as fs from 'fs'
import * as path from 'path'

const client = createClient({
  projectId: 'm2fbgni0',
  dataset: 'production',
  useCdn: false,
  token: 'your-token-here',
  apiVersion: '2024-01-01',
})

function parseCSV(filePath: string) {
  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split('\n').filter(line => line.trim())
  const headers = lines[0].split(',').map(h => h.trim())
  
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim())
    const obj: any = {}
    headers.forEach((header, i) => {
      const val = values[i]
      if (val && val.includes('|')) {
        obj[header] = val.split('|')
      } else if (header === 'order' || !isNaN(Number(val))) {
        obj[header] = parseInt(val) || 0
      } else {
        obj[header] = val || ''
      }
    })
    return obj
  })
}

async function importData(csvFile: string, docType: string) {
  const data = parseCSV(path.join(__dirname, csvFile))
  const transaction = client.transaction()
  
  data.forEach(item => {
    transaction.create({_type: docType, ...item})
  })
  
  await transaction.commit()
  console.log(`Imported ${data.length} ${docType} documents`)
}

const [csvFile, docType] = process.argv.slice(2)
if (!csvFile || !docType) {
  console.log('Usage: npx tsx importCSV.ts <csv-file> <document-type>')
  console.log('Example: npx tsx importCSV.ts people.csv person')
  process.exit(1)
}

importData(csvFile, docType)
