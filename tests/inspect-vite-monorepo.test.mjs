import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = join(__dirname, '..')
const fixtureRoot = join(repoRoot, 'tests', 'fixtures', 'vite-monorepo')
const scriptPath = join(repoRoot, 'vibe-frontend-deploy', 'scripts', 'inspect-vite-monorepo.mjs')

test('summarizes a Vite workspace without internal links', async () => {
  const { stdout } = await execFileAsync('node', [scriptPath, fixtureRoot, '--json'])
  const summary = JSON.parse(stdout)

  assert.equal(summary.root.name, 'fixture-monorepo')
  assert.deepEqual(summary.root.workspaces, ['apps/*', 'packages/*'])
  assert.equal(summary.root.hasAgentsFile, true)
  assert.equal(summary.apps.length, 1)
  assert.equal(summary.apps[0].relativePath, 'apps/web')
  assert.equal(summary.apps[0].vite.base, '/tools')
  assert.deepEqual(summary.apps[0].routes.sort(), ['/tools/', '/tools/existing'])
  assert.equal(JSON.stringify(summary).includes(['code', 'byted', 'org'].join('.')), false)
  assert.equal(JSON.stringify(summary).includes(['deploy', ['byte', 'dance'].join(''), 'net'].join('.')), false)
})

test('reports missing monorepo facts as warnings instead of mutating files', async () => {
  const { stdout } = await execFileAsync('node', [scriptPath, join(repoRoot, 'tests', 'fixtures'), '--json'])
  const summary = JSON.parse(stdout)

  assert.equal(summary.root.hasPackageJson, false)
  assert.ok(summary.warnings.some((warning) => warning.includes('package.json')))
})
