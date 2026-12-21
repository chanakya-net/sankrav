import { readFileSync } from 'node:fs'
import { products } from './products.mjs'

// A single orthographic projection keeps the routing grid and every face aligned.
export function blueprint(paths, root) {
  const mark = readFileSync(new URL('assets/symbol.svg', root), 'utf8')
  const symbol = mark.slice(mark.indexOf('<g'), mark.lastIndexOf('</svg>')).replace('#17191D', '#fff')
  function plate(y, primary = false) {
    const a = primary ? '#1645d9' : '#eaf1ff',
      b = primary ? '#102c9f' : '#c8dafa'
    return `<g transform="translate(0 ${y})" stroke="${primary ? '#123aba' : '#678acd'}" stroke-linejoin="round">
 <path d="M-85 0v13l85 49V49Z" fill="${a}"/>
 <path d="M85 0v13L0 62V49Z" fill="${b}"/>
 <path d="M-85 0 0-49 85 0 0 49Z" fill="${primary ? 'url(#blue)' : 'url(#white)'}"/>
 </g>`
  }
  function module(p, x, y) {
    const link = p ? `<a href="${p.id}.html" aria-label="Explore Sankrav ${p.name}">` : ''
    return `${link}<g transform="translate(${x} ${y}) scale(${p ? 1 : 1.22})">
 <path d="M-100 26 0-32 100 26 0 84Z" fill="#c1d6fa" opacity=".65"/>
 ${plate(19)}${plate(4, !p)}
 <g class="lid">${plate(-13, !p)}
 <g transform="translate(0,-13) matrix(1 .577 -1 .577 0 0)">
 ${p ? `<path transform="translate(-22,-22) scale(1.8333)" d="${paths[p.id]}" stroke="#1146bd" stroke-width="1.9" stroke-linejoin="round" fill="none"/>` : `<g transform="translate(-23,-22) scale(.12)">${symbol}</g>`}
 </g></g></g>${p ? `<text x="${x}" y="${y + 101}" text-anchor="middle">${p.name}</text></a>` : ''}`
  }
  function routes(signX, signY) {
    return `<g transform="translate(380 283) scale(${signX} ${signY})">${[0, 1, 2, 3, 4].map((i) => `<path d="M ${135 + i * 18} 0 l-74 43 130 75 42 -24 170 98" stroke="${i === 2 ? '#245cf2' : '#94b6ed'}" transform="translate(${i * -9} ${i * 5})"/>`).join('')}
   <path d="M0 0l244 141M60 34l182-106 125 72"/><circle cx="168" cy="97" r="3.5" fill="#184dde"/><circle cx="243" cy="-72" r="4.3" fill="white"/>
   <path d="M200 116l-75 44 138 80"/><path d="M192 120l-84 48 141 82"/><path d="M183 126l-91 52 140 81"/>
   <circle cx="125" cy="160" r="4" fill="white"/><circle cx="108" cy="168" r="4" fill="white"/>
   </g>`
  }
  return `<svg class="blueprint" viewBox="0 0 760 584" role="group" aria-label="Explore the four products">
 <defs>
 <linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#608eff"/><stop offset=".8" stop-color="#174de1"/></linearGradient>
 <linearGradient id="white" x1="0" y1="0" x2="1" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#f0f6ff"/></linearGradient>
 <pattern id="grid" width="80" height="46" patternUnits="userSpaceOnUse"><path d="M0 0L80 46M0 46L80 0" stroke="#d7e5f9" stroke-width=".9"/><circle cx="40" cy="23" r="1.6" fill="#b8cbef"/></pattern></defs>
 <rect width="760" height="584" fill="url(#grid)"/>
 <g fill="none" stroke="#6590d9" stroke-width="1.35">${routes(1, 1)}${routes(-1, 1)}${routes(1, -1)}${routes(-1, -1)}</g>
 ${module(products[0], 170, 132)}${module(products[1], 590, 132)}
 ${module(null, 380, 259)}${module(products[2], 170, 375)}${module(products[3], 590, 375)}
 </svg>`
}
