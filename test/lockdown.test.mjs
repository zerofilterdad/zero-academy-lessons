import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { LOCKDOWN_FILES } from '../scripts/lockdown-files.mjs'
import { eggTripped, redeem, resetTrip, LICENSE_URL, accessToken, refreshToken, clientSecret, webhookSecret } from '../scripts/decoy-license.mjs'
import { report, safeRel, verify } from '../scripts/verify-shipped.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const decoyKey = /^zfs_decoy_academy_[a-z]+_[0-9a-f]{32}$/
const forbidden = /AKIA|sk_live_|sk_test_|ghp_|github_pat_|eyJ/

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8')
}

function walkFiles(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name)
    const st = fs.lstatSync(abs)
    if (st.isDirectory()) walkFiles(abs, out)
    else if (st.isFile()) out.push(abs)
  }
  return out
}

test('shipped lesson bytes match the manifest and exclude honeypots', () => {
  const result = verify(root)
  assert.deepEqual(result.bad, [])
  assert.equal(result.ok, true)
  const shipped = JSON.parse(read('integrity/shipped-manifest.json'))
  assert.equal(shipped.algorithm, 'sha256')
  const keys = Object.keys(shipped.files)
  assert.ok(keys.includes('latest.json'))
  assert.ok(keys.includes('content/paths.json'))
  assert.ok(keys.includes('content/content.json'))
  for (const key of keys) {
    assert.equal(key === 'latest.json' || key.startsWith('content/'), true, key)
    assert.equal(key.includes('honeypot') || key.includes('_zfs') || key.includes('zfs_decoy'), false, key)
  }
  const latest = JSON.parse(read('latest.json'))
  assert.equal(latest.version, '0.8.0')
  const paths = JSON.parse(read('content/paths.json'))
  assert.equal(paths.schema, 1)
  for (const item of paths.paths) {
    for (const id of item.lessons) {
      assert.equal(id.includes('decoy') || id.includes('_zfs'), false, id)
      assert.equal(fs.existsSync(path.join(root, 'content', 'lessons', id)), true, id)
    }
  }
})

test('a changed lesson file fails the check and names the still', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'za-lock-'))
  fs.cpSync(root, dir, {
    recursive: true,
    filter: (src) => path.basename(src) !== '.git',
  })
  const target = path.join(dir, 'content', 'paths.json')
  const buf = fs.readFileSync(target)
  buf[0] = buf[0] ^ 0xff
  fs.writeFileSync(target, buf)
  const result = verify(dir)
  assert.equal(result.ok, false)
  assert.ok(result.bad.includes('mismatch:content/paths.json'))
  const message = report(result, true)
  assert.equal(message.code, 1)
  assert.match(message.text, /Install stopped/)
  assert.match(message.text, /Nice try/)
  assert.match(message.text, /honeypot\/_zfs\/nice-try-still\.png/)
  assert.equal(message.text.includes('zfs_decoy'), false)
  fs.writeFileSync(path.join(dir, 'content', 'extra-lesson.txt'), 'tamper\n')
  const extra = verify(dir)
  assert.ok(extra.bad.some((item) => item === 'extra:content/extra-lesson.txt'))
  fs.rmSync(dir, { recursive: true, force: true })
})

test('manifest paths cannot escape the repository', () => {
  assert.equal(safeRel('../latest.json'), null)
  assert.equal(safeRel('/etc/passwd'), null)
  assert.equal(safeRel('content/../latest.json'), null)
  assert.equal(safeRel('content/paths.json'), 'content/paths.json')
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'za-escape-'))
  fs.cpSync(path.join(root, 'integrity'), path.join(dir, 'integrity'), { recursive: true })
  fs.cpSync(path.join(root, 'content'), path.join(dir, 'content'), { recursive: true })
  fs.copyFileSync(path.join(root, 'latest.json'), path.join(dir, 'latest.json'))
  fs.cpSync(path.join(root, 'honeypot'), path.join(dir, 'honeypot'), { recursive: true })
  fs.cpSync(path.join(root, 'scripts'), path.join(dir, 'scripts'), { recursive: true })
  fs.cpSync(path.join(root, 'docs'), path.join(dir, 'docs'), { recursive: true })
  fs.cpSync(path.join(root, 'test'), path.join(dir, 'test'), { recursive: true })
  fs.cpSync(path.join(root, '.github'), path.join(dir, '.github'), { recursive: true })
  fs.copyFileSync(path.join(root, '.gitattributes'), path.join(dir, '.gitattributes'))
  fs.copyFileSync(path.join(root, '.gitleaks.toml'), path.join(dir, '.gitleaks.toml'))
  const manifestPath = path.join(dir, 'integrity', 'shipped-manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  manifest.files['../latest.json'] = 'abc'
  fs.writeFileSync(manifestPath, JSON.stringify(manifest))
  const result = verify(dir)
  assert.equal(result.ok, false)
  assert.ok(result.bad.some((item) => item.startsWith('escape:')))
  fs.rmSync(dir, { recursive: true, force: true })
})

test('decoy values are academy-tagged, fake, and outside the lessons', () => {
  const env = read('honeypot/_zfs/decoy-env.txt')
  const cfg = JSON.parse(read('honeypot/_zfs/decoy-config.json'))
  const git = read('honeypot/_zfs/decoy-git-config.txt')
  assert.match(env, /^# DECOY/)
  assert.match(git, /^# DECOY/)
  assert.match(cfg._comment, /DECOY honeypot/)
  assert.match(cfg._comment, /not a real credential/i)
  const packed = [env, JSON.stringify(cfg), git, accessToken, refreshToken, clientSecret, webhookSecret].join('\n')
  const keys = packed.match(/zfs_decoy_academy_[a-z]+_[0-9a-f]{32}/g) || []
  assert.ok(keys.length >= 12)
  assert.equal(new Set(keys).size, keys.length)
  for (const key of keys) assert.match(key, decoyKey)
  assert.equal(forbidden.test(packed), false)
  assert.match(cfg.database_url, /^postgres:\/\/zfs_decoy_academy_user:zfs_decoy_academy_dbpw_[0-9a-f]{32}@db\.zfs-decoy\.invalid:5432\/app$/)
  assert.match(env, /@db\.zfs-decoy\.invalid:5432\/app/)
  assert.match(git, /git@git\.zfs-decoy\.invalid:zfs-decoy\/academy-site\.git/)
  assert.equal(read('honeypot/_zfs/decoy-git-head.txt'), 'ref: refs/heads/main\n')
  for (const file of walkFiles(path.join(root, 'content'))) {
    const text = fs.readFileSync(file)
    if (text.includes(0)) continue
    const body = text.toString('utf8')
    assert.equal(body.includes('zfs_decoy'), false, file)
    assert.equal(body.includes('honeypot/_zfs'), false, file)
    assert.equal(body.includes('nice-try'), false, file)
  }
  const readme = read('README.md')
  assert.match(readme, /ZeroAcademy-Community-Setup/)
  assert.equal(readme.includes('_zfs'), false)
  assert.equal(readme.includes('zfs_decoy'), false)
})

test('the decoy license path trips the egg without a network call', () => {
  resetTrip()
  const calls = []
  const original = globalThis.fetch
  globalThis.fetch = () => {
    calls.push(1)
    throw new Error('decoy tried the network')
  }
  try {
    const hit = redeem(accessToken)
    const miss = redeem('nope')
    assert.equal(hit.matched, true)
    assert.equal(hit.ok, false)
    assert.equal(hit.decoy, true)
    assert.equal(hit.endpoint, LICENSE_URL)
    assert.equal(hit.egg, 'honeypot/_zfs/nice-try-still.png')
    assert.equal(miss.matched, false)
    assert.equal(calls.length, 0)
    assert.equal(eggTripped(), true)
    assert.match(LICENSE_URL, /^https:\/\/license\.academy\.invalid\//)
  } finally {
    globalThis.fetch = original
    resetTrip()
  }
  const verifier = read('scripts/verify-shipped.mjs')
  assert.equal(decoyKey.test(verifier), false)
  assert.equal(verifier.includes('decoy-license'), false)
})

test('the egg page plays once, falls back, and stays out of the lesson catalog', () => {
  const html = read('honeypot/_zfs/nice-try.html')
  assert.match(html, /<meta name="robots" content="noindex, nofollow, noarchive">/)
  const video = html.match(/<video\b[^>]*>/)
  assert.ok(video)
  assert.match(video[0], /\bautoplay\b/)
  assert.equal(/\bloop\b/.test(video[0]), false)
  assert.match(html, /prefers-reduced-motion:reduce/)
  assert.match(html, /\.egg-video\{display:none\}/)
  assert.match(html, /\.still\{display:block\}/)
  assert.match(html, /src="\/_zfs\/nice-try\.webm"/)
  assert.match(html, /src="\/_zfs\/nice-try-still\.png"/)
  assert.match(html, /src="\/_zfs\/nice-try\.gif"/)
  assert.match(html, /Placeholder card/)
  assert.equal(/<a\b/i.test(html), false)
  assert.equal(/devtools|debugger/i.test(html), false)
  const png = fs.readFileSync(path.join(root, 'honeypot/_zfs/nice-try-still.png'))
  const gif = fs.readFileSync(path.join(root, 'honeypot/_zfs/nice-try.gif'))
  const webm = fs.readFileSync(path.join(root, 'honeypot/_zfs/nice-try.webm'))
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(png.readUInt32BE(16), 384)
  assert.equal(png.readUInt32BE(20), 384)
  assert.equal(gif.subarray(0, 6).toString('ascii'), 'GIF89a')
  assert.equal(webm.subarray(0, 4).toString('hex'), '1a45dfa3')
  const onDisk = fs.readdirSync(path.join(root, 'honeypot/_zfs')).sort()
  const listed = LOCKDOWN_FILES.filter((rel) => rel.startsWith('honeypot/_zfs/')).map((rel) => path.basename(rel)).sort()
  assert.deepEqual(onDisk, listed)
})

test('scanner rewrites stay on honeypot files and off the lesson tree', () => {
  const cfg = JSON.parse(read('honeypot/vercel.json'))
  assert.equal(cfg.rewrites.length, 31)
  const bySource = Object.fromEntries(cfg.rewrites.map((rule) => [rule.source, rule.destination]))
  assert.equal(bySource['/.env'], '/_zfs/decoy-env.txt')
  assert.equal(bySource['/.git/config'], '/_zfs/decoy-git-config.txt')
  assert.equal(bySource['/.git/HEAD'], '/_zfs/decoy-git-head.txt')
  assert.equal(bySource['/api/keys'], '/_zfs/decoy-config.json')
  assert.equal(bySource['/wp-admin'], '/_zfs/nice-try.html')
  assert.equal(bySource['/admin'], '/_zfs/nice-try.html')
  const gitConfig = cfg.rewrites.findIndex((rule) => rule.source === '/.git/config')
  const gitHead = cfg.rewrites.findIndex((rule) => rule.source === '/.git/HEAD')
  const gitWild = cfg.rewrites.findIndex((rule) => rule.source === '/.git/:path*')
  assert.ok(gitConfig !== -1 && gitHead !== -1 && gitConfig < gitWild && gitHead < gitWild)
  for (const rule of cfg.rewrites) {
    assert.match(rule.destination, /^\/_zfs\/[^/]+$/)
    assert.equal(fs.existsSync(path.join(root, 'honeypot', rule.destination.slice(1))), true, rule.destination)
    assert.equal(rule.source.includes('acme-challenge'), false)
    assert.equal(rule.source.startsWith('/content'), false)
  }
  assert.equal(cfg.headers.length, 1)
  const header = cfg.headers[0]
  const robots = header.headers.find((item) => item.key === 'X-Robots-Tag')
  const cache = header.headers.find((item) => item.key === 'Cache-Control')
  assert.equal(robots.value, 'noindex, nofollow, noarchive')
  assert.equal(cache.value, 'no-store')
  const pattern = new RegExp(`^${header.source}$`)
  assert.equal(pattern.test('/.env'), true)
  assert.equal(pattern.test('/wp-admin'), true)
  assert.equal(pattern.test('/_zfs/nice-try.html'), true)
  assert.equal(pattern.test('/content/paths.json'), false)
  assert.equal(pattern.test('/latest.json'), false)
  assert.equal(pattern.test('/.well-known/acme-challenge/token'), false)
  assert.equal(fs.existsSync(path.join(root, 'vercel.json')), false)
})

test('ci runs the node check and gitleaks, and the notes stay honest', () => {
  const workflow = read('.github/workflows/lockdown.yml')
  assert.match(workflow, /node --test test\/lockdown\.test\.mjs/)
  assert.match(workflow, /gitleaks detect/)
  assert.match(workflow, /gitleaks_8\.30\.1_linux_x64\.tar\.gz/)
  assert.match(workflow, /contents: read/)
  assert.equal(/vercel --prod|gh release|softprops\/action-gh-release|npm publish/i.test(workflow), false)
  const leaks = read('.gitleaks.toml')
  assert.match(leaks, /useDefault = true/)
  assert.match(leaks, /honeypot\/_zfs\/decoy-\.\*/)
  assert.match(leaks, /scripts\/decoy-license\\.mjs/)
  assert.match(leaks, /integrity\/shipped-manifest\\.json/)
  assert.match(leaks, /integrity\/lockdown-manifest\\.json/)
  assert.equal(leaks.includes('content/'), false)
  const notes = read('docs/ZFS-LOCKDOWN.md')
  assert.match(notes, /Do not merge/)
  assert.match(notes, /Do not publish a release/)
  assert.match(notes, /no TLS client/)
  assert.match(notes, /X25519MLKEM768/)
  assert.match(notes, /placeholder/i)
  assert.match(notes, /zfs_decoy_academy_/)
  const ps1 = read('scripts/Verify-Shipped.ps1')
  assert.match(ps1, /Get-FileHash -LiteralPath \$abs -Algorithm SHA256/)
  assert.match(ps1, /integrity\/shipped-manifest\.json/)
  assert.match(ps1, /integrity\/lockdown-manifest\.json/)
  assert.match(ps1, /Nice try\. See honeypot\/_zfs\/nice-try-still\.png/)
  assert.match(ps1, /exit 1/)
  assert.equal(decoyKey.test(ps1), false)
  const lockdown = JSON.parse(read('integrity/lockdown-manifest.json'))
  assert.deepEqual(Object.keys(lockdown.files).sort(), [...LOCKDOWN_FILES].sort())
  for (const rel of LOCKDOWN_FILES) {
    assert.equal(rel.startsWith('content/'), false, rel)
  }
})

test('the command exits 0 on a clean tree and prints no decoy token', () => {
  const run = spawnSync(process.execPath, ['scripts/verify-shipped.mjs', '--install'], {
    cwd: root,
    encoding: 'utf8',
  })
  assert.equal(run.status, 0, run.stderr)
  assert.match(run.stdout, /install check ok/)
  assert.equal(`${run.stdout}\n${run.stderr}`.includes('zfs_decoy'), false)
  assert.throws(() => crypto.generateKeyPairSync('ml-kem-768'), /supported key type/)
})
