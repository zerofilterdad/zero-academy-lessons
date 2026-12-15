// SHA-256 check for Zero Academy lesson files and the lockdown files.
// Install-time: node scripts/verify-shipped.mjs --install
// Exit 0 when the manifests match the bytes on disk.
// Exit 1 names the Nice Try still and does not print decoy tokens.
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { LOCKDOWN_FILES } from './lockdown-files.mjs'

export const EGG = 'honeypot/_zfs/nice-try-still.png'

export function safeRel(rel) {
  if (typeof rel !== 'string' || rel.length === 0) return null
  if (rel.includes('\\') || rel.startsWith('/') || rel.includes('\0')) return null
  if (rel.split('/').some((part) => part === '' || part === '.' || part === '..')) return null
  return rel
}

export function hashOrEmpty(root, rel) {
  const safe = safeRel(rel)
  if (!safe) return ''
  const abs = path.resolve(root, ...safe.split('/'))
  const rootResolved = path.resolve(root)
  if (abs !== rootResolved && !abs.startsWith(rootResolved + path.sep)) return ''
  try {
    const st = fs.lstatSync(abs)
    if (!st.isFile() || st.isSymbolicLink()) return ''
    return createHash('sha256').update(fs.readFileSync(abs)).digest('hex')
  } catch {
    return ''
  }
}

export function listShipped(root) {
  const files = []
  const bad = []
  const base = path.join(root, 'content')
  if (!fs.existsSync(base)) {
    bad.push('missing:content')
  } else {
    const walk = (dir, rel) => {
      for (const name of fs.readdirSync(dir).sort()) {
        const abs = path.join(dir, name)
        const child = `${rel}/${name}`
        const st = fs.lstatSync(abs)
        if (st.isSymbolicLink()) {
          bad.push(`symlink:${child}`)
          continue
        }
        if (st.isDirectory()) walk(abs, child)
        else if (st.isFile()) files.push(child)
        else bad.push(`special:${child}`)
      }
    }
    walk(base, 'content')
  }
  const latestAbs = path.join(root, 'latest.json')
  if (!fs.existsSync(latestAbs)) bad.push('missing:latest.json')
  else {
    const st = fs.lstatSync(latestAbs)
    if (st.isSymbolicLink() || !st.isFile()) bad.push('symlink:latest.json')
    else files.push('latest.json')
  }
  files.sort()
  return { files, bad }
}

function readManifest(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return null
  }
}

export function verify(root) {
  const bad = []
  const shipped = readManifest(path.join(root, 'integrity', 'shipped-manifest.json'))
  const lockdown = readManifest(path.join(root, 'integrity', 'lockdown-manifest.json'))
  if (!shipped) bad.push('missing:integrity/shipped-manifest.json')
  if (!lockdown) bad.push('missing:integrity/lockdown-manifest.json')

  if (shipped) {
    if (shipped.algorithm !== 'sha256') bad.push('algorithm:shipped')
    const disk = listShipped(root)
    bad.push(...disk.bad)
    const listed = []
    for (const [rel, expect] of Object.entries(shipped.files || {})) {
      const safe = safeRel(rel)
      const allowed = safe === 'latest.json' || (safe && safe.startsWith('content/'))
      if (!allowed || safe.includes('honeypot') || safe.includes('_zfs') || safe.includes('zfs_decoy')) {
        bad.push(`escape:${rel}`)
        continue
      }
      listed.push(safe)
      if (hashOrEmpty(root, safe) !== expect) bad.push(`mismatch:${safe}`)
    }
    const onDisk = new Set(disk.files)
    const inList = new Set(listed)
    for (const rel of disk.files) if (!inList.has(rel)) bad.push(`extra:${rel}`)
    for (const rel of listed) if (!onDisk.has(rel)) bad.push(`missing:${rel}`)
  }

  if (lockdown) {
    if (lockdown.algorithm !== 'sha256') bad.push('algorithm:lockdown')
    const have = new Set(Object.keys(lockdown.files || {}))
    for (const rel of LOCKDOWN_FILES) {
      if (!have.has(rel)) bad.push(`lockdown-missing:${rel}`)
    }
    for (const [rel, expect] of Object.entries(lockdown.files || {})) {
      const safe = safeRel(rel)
      if (!safe || safe.startsWith('content/') || safe === 'latest.json') {
        bad.push(`escape:${rel}`)
        continue
      }
      if (hashOrEmpty(root, safe) !== expect) bad.push(`mismatch:${safe}`)
    }
  }

  return { ok: bad.length === 0, bad }
}

function repoRootFromArgs(argv) {
  const index = argv.indexOf('--root')
  if (index !== -1 && argv[index + 1]) return path.resolve(argv[index + 1])
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
}

export function report(result, install) {
  if (result.ok) return { code: 0, text: install ? 'install check ok' : 'shipped files match' }
  const prefix = install ? 'Install stopped. ' : ''
  const lines = [
    `${prefix}Shipped files were changed. Nice try. See ${EGG}`,
    `mismatch count: ${result.bad.length}`,
  ]
  return { code: 1, text: lines.join('\n') }
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirect) {
  const install = process.argv.includes('--install')
  const result = verify(repoRootFromArgs(process.argv))
  const out = report(result, install)
  if (out.code === 0) console.log(out.text)
  else console.error(out.text)
  process.exit(out.code)
}
