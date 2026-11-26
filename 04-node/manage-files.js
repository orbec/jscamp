import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'

const content = await readFile('archivo.txt', 'utf-8')
console.log(content)

const outputDir = join('output', 'files', 'documents1')
await mkdir(outputDir, { recursive: true })

const upperCase = content.toUpperCase()
const outputFile = join(outputDir, 'archivo-uppercase.txt')
await writeFile(outputFile, upperCase)
console.log(outputDir)
console.log(basename(outputFile))
console.log(extname(outputFile))
console.log(outputFile)
console.log(upperCase)
