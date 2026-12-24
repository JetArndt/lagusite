/**
 * Release metadata shown across the site.
 * The Windows r1.0 installer is available; macOS and Linux builds follow.
 */
export const APP = {
  name: 'Lagu',
  version: 'r1.0.1',
  versionLabel: 'r1.0.1',
  tagline: 'A lightweight, local-first desktop music player for your own library.'
} as const

export const WINDOWS_DOWNLOAD_URL = '/downloads/Lagu%20Music%20Player_1.0.1_x64-setup.exe'
export const LATEST_MANIFEST_URL = '/downloads/latest.json'

export type Os = 'windows' | 'macos' | 'linux'
