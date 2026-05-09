import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'
import test from 'node:test'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(__dirname, '..')
const forbidden = [
  ['internal code host', ['code', 'byted', 'org'].join('\\.')],
  ['internal deploy host', ['deploy', ['byte', 'dance'].join(''), 'net'].join('\\.')],
  ['internal app host', ['dupe', ['byte', 'dance'].join(''), 'net'].join('\\.')],
  ['company domain keyword', ['byte', 'dance'].join('')],
  ['internal deploy product name', ['goo', 'fy'].join('')],
  ['personal internal repository owner', ['wang', 'junjie'].join('')],
  ['internal route base', ['self', 'help'].join('_')]
].map(([label, source]) => ({ label, pattern: new RegExp(source, 'i') }))

const ignoredDirs = new Set(['.git', 'node_modules'])
const textExtensions = new Set(['.md', '.yaml', '.json', '.mjs', '.tsx', '.ts', '.js', '.txt'])

function collectFiles(dir) {
  const files = []
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    const stat = statSync(path)
    if (stat.isDirectory()) {
      if (!ignoredDirs.has(entry)) files.push(...collectFiles(path))
    } else {
      files.push(path)
    }
  }
  return files
}

test('public files do not contain internal deployment details', () => {
  const offenders = []

  for (const file of collectFiles(repoRoot)) {
    if (!textExtensions.has(file.slice(file.lastIndexOf('.')))) continue
    const text = readFileSync(file, 'utf8')
    for (const { label, pattern } of forbidden) {
      if (pattern.test(text)) offenders.push(`${relative(repoRoot, file)} matched ${label}`)
    }
  }

  assert.deepEqual(offenders, [])
})

test('user-facing README presents a two-step non-technical workflow', () => {
  const readme = readFileSync(join(repoRoot, 'README.md'), 'utf8')

  assert.match(readme, /第一步/)
  assert.match(readme, /第二步/)
  assert.match(readme, /没有固定的第三步、第四步/)
  assert.match(readme, /MR\/PR 链接/)
  assert.match(readme, /群里的审核提醒话术/)
  assert.match(readme, /帮我部署/)
  assert.equal(readme.includes('路径用'), false)
  assert.equal(readme.includes('/my_tool'), false)
  assert.equal(readme.includes('/xxx'), false)
})
