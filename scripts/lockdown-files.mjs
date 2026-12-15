// Files the install check hashes besides the lesson catalog.
// Lesson bytes live in integrity/shipped-manifest.json, not in this list.
export const LOCKDOWN_FILES = [
  '.gitattributes',
  '.gitleaks.toml',
  '.github/workflows/lockdown.yml',
  'docs/ZFS-LOCKDOWN.md',
  'honeypot/vercel.json',
  'honeypot/_zfs/decoy-config.json',
  'honeypot/_zfs/decoy-env.txt',
  'honeypot/_zfs/decoy-git-config.txt',
  'honeypot/_zfs/decoy-git-head.txt',
  'honeypot/_zfs/nice-try-still.png',
  'honeypot/_zfs/nice-try.gif',
  'honeypot/_zfs/nice-try.html',
  'honeypot/_zfs/nice-try.webm',
  'scripts/Verify-Shipped.ps1',
  'scripts/decoy-license.mjs',
  'scripts/lockdown-files.mjs',
  'scripts/refresh-shipped-manifest.mjs',
  'scripts/verify-shipped.mjs',
  'test/lockdown.test.mjs',
]
