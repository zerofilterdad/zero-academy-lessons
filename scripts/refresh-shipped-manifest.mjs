// Rewrite the integrity manifests from the current files. Run this after an intentional edit.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCKDOWN_FILES } from './lockdown-files.mjs'
import { hashOrEmpty, listShipped } from './verify-shipped.mjs'

function manifest(pairs) {
  const files = {}
  for (const key of Object.keys(pairs).sort()) files[key] = pairs[key]
  return JSON.stringify({ algorithm: 'sha256', files }, null, 2) + '\n'
}

export function writeManifests(root) {
  const shippedList = listShipped(root)
  if (shippedList.bad.length) {
    throw new Error('shipped tree is not a plain file list: ' + shippedList.bad.join(', '))
  }
  const shipped = {}
  for (const rel of shippedList.files) shipped[rel] = hashOrEmpty(root, rel)
  const lockdown = {}
  for (const rel of LOCKDOWN_FILES) {
    const hash = hashOrEmpty(root, rel)
    if (!hash) throw new Error('missing lockdown file: ' + rel)
    lockdown[rel] = hash
  }
  const dir = path.join(root, 'integrity')
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'shipped-manifest.json'), manifest(shipped))
  fs.writeFileSync(path.join(dir, 'lockdown-manifest.json'), manifest(lockdown))
  return { shipped: shippedList.files.length, lockdown: LOCKDOWN_FILES.length }
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirect) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const counts = writeManifests(root)
  console.log(`wrote integrity manifests (${counts.shipped} shipped, ${counts.lockdown} lockdown)`)
}
