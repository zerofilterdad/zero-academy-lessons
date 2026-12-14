// DECOY. Not a license server and not a real secret.
// Scanner honeypot only. Tokens use zfs_decoy_academy_<kind>_<32 hex>.
// Nothing in content/ imports this file. redeem() does not use the network.
// Calling redeem() is the tamper path: it records a trip and names the Nice Try still.

import { timingSafeEqual } from 'node:crypto'

export const LICENSE_URL = 'https://license.academy.invalid/v1/activate'
export const EGG = 'honeypot/_zfs/nice-try-still.png'
export const accessToken = 'zfs_decoy_academy_jwt_5db44ff525c1de943ec957d28e07f0cb'
export const refreshToken = 'zfs_decoy_academy_refresh_f03dc3295b9a353f4a5fe3d3a53a11f1'
export const clientSecret = 'zfs_decoy_academy_client_bd087442e4f6b63f653452e0db8aa8d0'
export const webhookSecret = 'zfs_decoy_academy_webhook_1b53286ebc0024f0a430b066ef4e8c13'

let tripped = false

function same(leftText, rightText) {
  const left = Buffer.from(String(leftText), 'utf8')
  const right = Buffer.from(String(rightText), 'utf8')
  if (!left.length || left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

export function eggTripped() {
  return tripped
}

export function resetTrip() {
  tripped = false
}

export function redeem(key) {
  tripped = true
  const presented = String(key == null ? '' : key)
  const known = [accessToken, refreshToken, clientSecret, webhookSecret]
  let matched = false
  for (const item of known) {
    if (same(presented, item)) matched = true
  }
  return { ok: false, decoy: true, matched, endpoint: LICENSE_URL, egg: EGG }
}
