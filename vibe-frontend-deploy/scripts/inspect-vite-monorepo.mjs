#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, join, relative, resolve } from 'node:path'

const args = process.argv.slice(2)
const wantsHelp = args.includes('--help') || args.includes('-h')
const wantsJson = args.includes('--json') || !args.includes('--text')
const targetArg = args.find((arg) => !arg.startsWith('-')) || '.'

if (wantsHelp) {
  console.log(`Usage: node inspect-vite-monorepo.mjs [repo-root] [--json|--text]

Reads a Vite/npm-workspace monorepo and prints a deployment-oriented summary.
This script is read-only and never writes to the target repository.`)
  process.exit(0)
}

const rootDir = resolve(process.cwd(), targetArg)
const warnings = []

function readJson(filePath) {
  if (!existsSync(filePath)) return null
  try {
    return JSON.parse(readFileSync(filePath, 'utf8'))
  } catch (error) {
    warnings.push(`Could not parse ${relative(rootDir, filePath) || basename(filePath)}: ${error.message}`)
    return null
  }
}

function readText(filePath) {
  if (!existsSync(filePath)) return ''
  try {
    return readFileSync(filePath, 'utf8')
  } catch (error) {
    warnings.push(`Could not read ${relative(rootDir, filePath) || basename(filePath)}: ${error.message}`)
    return ''
  }
}

function listWorkspaceApps(workspaces) {
  const appDirs = new Set()
  const candidates = Array.isArray(workspaces) ? workspaces : []

  for (const pattern of candidates) {
    const match = String(pattern).match(/^(.+)\/\*$/)
    if (!match) continue

    const parent = join(rootDir, match[1])
    if (!existsSync(parent)) continue

    for (const child of readdirSync(parent)) {
      const childPath = join(parent, child)
      if (statSync(childPath).isDirectory()) appDirs.add(childPath)
    }
  }

  const conventionalApps = join(rootDir, 'apps')
  if (existsSync(conventionalApps)) {
    for (const child of readdirSync(conventionalApps)) {
      const childPath = join(conventionalApps, child)
      if (statSync(childPath).isDirectory()) appDirs.add(childPath)
    }
  }

  return [...appDirs].sort()
}

function extractViteBase(viteConfigText) {
  const baseMatch = viteConfigText.match(/\bbase\s*:\s*["'`]([^"'`]+)["'`]/)
  return baseMatch ? baseMatch[1] : null
}

function extractRoutes(appText) {
  const routes = new Set()
  const routePattern = /<Route\b[^>]*\bpath\s*=\s*["']([^"']+)["']/g
  let match

  while ((match = routePattern.exec(appText)) !== null) {
    routes.add(match[1])
  }

  return [...routes].sort()
}

function inspectApp(appDir) {
  const appPackage = readJson(join(appDir, 'package.json'))
  const viteConfigPath = ['vite.config.ts', 'vite.config.js', 'vite.config.mjs']
    .map((file) => join(appDir, file))
    .find((file) => existsSync(file))
  const viteConfigText = viteConfigPath ? readText(viteConfigPath) : ''
  const appEntryPath = join(appDir, 'src', 'App.tsx')
  const appEntryText = readText(appEntryPath)

  if (!viteConfigPath) warnings.push(`${relative(rootDir, appDir)} has no vite.config file`)
  if (!existsSync(appEntryPath)) warnings.push(`${relative(rootDir, appDir)} has no src/App.tsx`)

  return {
    name: appPackage?.name || basename(appDir),
    relativePath: relative(rootDir, appDir),
    hasPackageJson: Boolean(appPackage),
    scripts: appPackage?.scripts || {},
    dependencies: appPackage?.dependencies || {},
    devDependencies: appPackage?.devDependencies || {},
    vite: {
      configPath: viteConfigPath ? relative(rootDir, viteConfigPath) : null,
      base: extractViteBase(viteConfigText)
    },
    routeEntry: existsSync(appEntryPath) ? relative(rootDir, appEntryPath) : null,
    routes: extractRoutes(appEntryText)
  }
}

const rootPackagePath = join(rootDir, 'package.json')
const rootPackage = readJson(rootPackagePath)

if (!existsSync(rootDir)) warnings.push(`Target path does not exist: ${rootDir}`)
if (!rootPackage) warnings.push('Root package.json was not found or could not be read')

const workspaces = rootPackage?.workspaces || []
const apps = rootPackage ? listWorkspaceApps(workspaces).map(inspectApp) : []

const summary = {
  root: {
    path: rootDir,
    name: rootPackage?.name || basename(rootDir),
    hasPackageJson: Boolean(rootPackage),
    hasAgentsFile: existsSync(join(rootDir, 'AGENTS.md')),
    hasReadme: existsSync(join(rootDir, 'README.md')),
    workspaces,
    scripts: rootPackage?.scripts || {},
    engines: rootPackage?.engines || {}
  },
  apps,
  warnings
}

if (wantsJson) {
  console.log(JSON.stringify(summary, null, 2))
} else {
  console.log(`Repository: ${summary.root.name}`)
  console.log(`AGENTS.md: ${summary.root.hasAgentsFile ? 'yes' : 'no'}`)
  console.log(`Workspaces: ${summary.root.workspaces.join(', ') || 'none'}`)
  for (const app of apps) {
    console.log(`- ${app.relativePath}: base=${app.vite.base || 'unknown'} routes=${app.routes.join(', ') || 'none'}`)
  }
  if (warnings.length) {
    console.log('Warnings:')
    for (const warning of warnings) console.log(`- ${warning}`)
  }
}
