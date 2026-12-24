// Single place for release/download configuration.
// "latest/download/<asset>" URLs always point to the newest GitHub Release, so new releases
// need no website change as long as asset names stay the same.
export const OWNER = 'Darakshan-Imteyaz'
export const REPO = 'jobhunt-agent'
export const REPO_URL = `https://github.com/${OWNER}/${REPO}`
export const RELEASES_URL = `${REPO_URL}/releases`
export const LATEST_RELEASE_URL = `${REPO_URL}/releases/latest`
export const ASSETS = {
  mac: 'JobHuntAgent-macOS-arm64.zip',
  win: 'JobHuntAgent-Windows-x64-Setup.exe',
  android: 'JobHuntAgent-Android.apk',
  sums: 'SHA256SUMS.txt',
}
export const downloadUrl = (asset) => `${REPO_URL}/releases/latest/download/${asset}`
// Shown until the GitHub API answers (and if it is unreachable / rate-limited).
export const FALLBACK_VERSION = 'v0.3.0'
