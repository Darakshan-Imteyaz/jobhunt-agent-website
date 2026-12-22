import './style.css'
import { ASSETS, FALLBACK_VERSION, OWNER, REPO } from './config.js'

document.documentElement.classList.remove('no-js')
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]

// ---------------------------------------------------------------- nav
const nav = $('.nav')
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8)
window.addEventListener('scroll', onScroll, { passive: true })
onScroll()
const menuBtn = $('.menu-btn')
const menu = $('#mobile-menu')
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') !== 'true'
  menuBtn.setAttribute('aria-expanded', String(open))
  menu.hidden = !open
})
$$('#mobile-menu a').forEach((a) => a.addEventListener('click', () => { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false') }))

// ---------------------------------------------------------------- reveal on scroll
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null
$$('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')))
// Safety net: anchor jumps can skip past elements without an intersection event — reveal anything
// that is above the bottom of the viewport so no section can stay invisible.
let ticking = false
const revealPassed = () => {
  ticking = false
  const limit = window.innerHeight * 0.95
  $$('.reveal:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < limit) el.classList.add('in') })
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(revealPassed) } }, { passive: true })
window.addEventListener('load', revealPassed)
window.addEventListener('hashchange', () => setTimeout(revealPassed, 50))

// spotlight on feature cards
$$('.feature').forEach((card) => card.addEventListener('pointermove', (e) => {
  const r = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - r.left}px`)
  card.style.setProperty('--my', `${e.clientY - r.top}px`)
}))

// ---------------------------------------------------------------- screenshot tabs
const SHOTS = {
  match: ['match-analysis-dark', 'Match analysis: matched and missing skills, experience and location fit, strengths, concerns and score breakdown'],
  detail: ['job-detail-dark', 'Job details with description, status, all source links and tracking'],
  apps: ['applications-dark', 'Application tracker board from Saved to Offer'],
  discover: ['discover-light', 'Discover jobs list in light mode with filters'],
  sources: ['sources-dark', 'Source management showing each job source, its access method and health'],
}
const shot = $('#shot')
$$('.tabs button').forEach((b) => b.addEventListener('click', () => {
  $$('.tabs button').forEach((x) => x.setAttribute('aria-selected', String(x === b)))
  const [file, alt] = SHOTS[b.dataset.shot]
  shot.classList.add('fading')
  const img = new Image()
  img.onload = () => { shot.src = img.src; shot.alt = alt; shot.classList.remove('fading') }
  img.src = new URL(`./screens/${file}.webp`, document.baseURI).href
}))

// ---------------------------------------------------------------- OS detection
const ua = navigator.userAgent
const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ''
const os = /Win/i.test(platform) || /Windows/i.test(ua) ? 'win' : /Mac/i.test(platform) || /Macintosh/i.test(ua) ? 'mac' : null
if (os && !/iPhone|iPad|Android/i.test(ua)) $$(`.dl[data-os="${os}"]`).forEach((el) => el.classList.add('recommended'))

// ---------------------------------------------------------------- release info (version, date, sizes)
const setVersion = (v) => $$('[data-version]').forEach((el) => { el.textContent = v })
setVersion(FALLBACK_VERSION)
const fmtSize = (b) => `· ${(b / 1024 / 1024).toFixed(0)} MB`
fetch(`https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } })
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((rel) => {
    if (rel.tag_name) setVersion(rel.tag_name)
    if (rel.published_at) {
      const d = new Date(rel.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
      $$('[data-release-date]').forEach((el) => { el.textContent = `· released ${d}` })
    }
    const find = (name) => (rel.assets || []).find((a) => a.name === name)
    const mac = find(ASSETS.mac)
    const win = find(ASSETS.win)
    if (mac) $('[data-size="mac"]').textContent = fmtSize(mac.size)
    if (win) $('[data-size="win"]').textContent = fmtSize(win.size)
    // Never leave a dead download link: if the latest release lacks an installer, say so instead.
    for (const [key, asset] of [['mac', mac], ['win', win]]) {
      if (asset) continue
      $$(`.dl[data-os="${key}"]`).forEach((el) => {
        el.classList.add('unavailable')
        el.removeAttribute('href')
        el.setAttribute('aria-disabled', 'true')
        el.title = 'This installer is not part of the latest release yet — see all releases'
        const small = el.querySelector('small')
        if (small) small.textContent = 'Not available in the latest release yet'
      })
    }
  })
  .catch(() => { /* offline or rate-limited: static fallback version stays, links still work */ })

$('#year').textContent = String(new Date().getFullYear())
