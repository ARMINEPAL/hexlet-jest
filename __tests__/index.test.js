import reverse from '../src/index.js'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getFixturePath = filename => path.join(__dirname, '..', '__fixtures__', filename)

const readFile = filename => fs.readFileSync(getFixturePath(filename), 'utf-8')

test('reverse', () => {
    const data = readFile('data.txt').trim()
    const result = readFile('result.txt').trim()
    expect(reverse(data)).toEqual(result)
  expect(reverse('hello')).toEqual('olleh')
  expect(reverse('')).toEqual('')
})