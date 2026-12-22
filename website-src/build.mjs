import { showcases, showcase } from './showcase.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { products, connections } from './products.mjs'
import { blueprint } from './blueprint.mjs'
const root = new URL('../website/', import.meta.url)
// Keep an existing browser tab from reusing the previous design's CSS, JS or gallery thumbnails.
function save(path, text) {
  const destination = new URL(path, root)
  const html = text.replace(/(href|src)="([^"]+\.(?:css|js|webp))"/g, (_, attr, file) => {
    const data = readFileSync(new URL(file, destination))
    const version = createHash('sha256').update(data).digest('hex').slice(0, 10)
    return `${attr}="${file}?v=${version}"`
  })
  writeFileSync(destination, html + '\n')
}
const email = 'contactus@sankrav.com'
const arrow = (dir = '') =>
  `<svg class="arr ${dir}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>`
const link = (url, label, cls = 'textlink', dir = '') =>
  `<a class="${cls}" href="${url}">${label}${arrow(dir)}</a>`
const mark = (dark = false) =>
  `<a class="brand" href="./"><img alt="Sankrav" width="160" height="35" src="assets/logo${dark ? '-on-dark' : ''}.svg"></a>`
const paths = {
  identity: 'M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6L12 2ZM8 12l3 3 5-6',
  messages: 'M3 3h14v11H8l-5 4V3Zm7 14v2h6l5 3V8h-1M6 7h8M6 10h5',
  retail: 'M3 9l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM5 12v9h14v-9M9 21v-6h6v6',
  garage: 'M3 11l2-6h14l2 6v8H3v-8Zm0 0h18M6 15h3m6 0h3M5 19v3m14-3v3M1 9h2m18 0h2',
  connections: 'M4 6h16m-5-5 5 5-5 5m5 7H4l5-5m-5 5 5 5',
}
const icon = (p) =>
  `<svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="${paths[p.id]}"/></svg>`
const href = (p) => p.id + '.html'
const enquire = (p) =>
  link(
    '#contact',
    p === connections ? 'Discuss a use case' : p ? 'Request a demo' : 'Contact sales',
    'cta',
    'ne',
  )
const menu =
  () => `<details class="menu"><summary>Products<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></summary>
 <div class="drop">${products.map((p) => `<a href="${href(p)}">${icon(p)}<span>Sankrav ${p.name}<small>${p.category}</small></span>${arrow('ne')}</a>`).join('')}
 ${link('./#products', 'Compare all products')}</div></details>`
function header() {
  const links = `<a href="connections.html">App connections</a><a href="./#about">Company</a>`
  return `<a class="skip" href="#main">Skip to content</a>
 <header class="mast"><div class="wrap bar">
 ${mark()}
 <button class="toggle" aria-controls="navigation" aria-expanded="false" aria-label="Menu" hidden><span></span><span></span></button>
 <nav id="navigation" aria-label="Primary">${menu()}${links}</nav>
 ${link('#contact', 'Contact sales', 'touch', 'ne')}
 </div></header>`
}
function end(p) {
  const subject =
    p === connections
      ? 'Upcoming application connections'
      : p
        ? 'Sankrav ' + p.name + ' demo'
        : 'Sankrav products'
  return `<footer id="contact"><div class="wrap">
 <div class="sales"><div><h2>${p === connections ? 'What would you like to connect?' : p ? 'Talk to us about ' + p.name : 'Talk to our sales team'}</h2>
 <p>${p === connections ? 'Tell us which applications you use and what they need to exchange.' : p ? 'Request a walkthrough or ask about pricing for your business.' : 'Pick a product and ask us for a demo or a quote.'}</p></div>
 <div class="address">${link('mailto:' + email + '?subject=' + encodeURIComponent(subject), email, 'email', 'ne')}
 <button class="copy" hidden>Copy email address</button><span class="result" role="status"></span></div></div>
 <div class="foot">${mark(true)}<nav aria-label="Products">${products.map((p) => `<a href="${href(p)}">${p.name}</a>`).join('')}<a href="connections.html">App connections</a></nav>${link('#top', 'Back to top', 'back', 'up')}</div>
 <small>© 2026 Sankrav</small></div></footer>`
}
function upcoming() {
  return `<aside class="future"><div class="wrap">${icon(connections)}
 <div><strong>Coming soon</strong><h2>Secure communication between apps</h2></div>
 ${link('connections.html', 'See what’s planned')}</div></aside>`
}
function company() {
  return `<section class="company wrap gap" id="about"><h2>About Sankrav</h2><div>
 <p>Sankrav builds application services for software teams and business software for retailers and automotive workshops.</p>
 <p>You can buy each Sankrav product separately. Connect Identity or Messages to your own applications, or choose Retail or Garage for the way your team works.</p>
 <details><summary>Can we use our own software with Sankrav?</summary><p>Yes. Identity provides sign-in for applications you register. Messages accepts requests from your applications to send customer updates. You can choose either service independently.</p></details>
 <details><summary>Does shared sign-in let applications share data?</summary><p>No. Signing in identifies a person. Permission for one application to request data from another is separate. ${link('connections.html', 'See the planned capability')}</p></details>
 </div></section>`
}
const productTable = () => `<section class="directory wrap gap" id="products"><h2>Choose a product</h2>
 ${products.map((p) => `<a href="${href(p)}">${icon(p)}<h3>${p.name}</h3><p>${p.outcome}</p>${arrow('ne')}</a>`).join('')}</section>`

// Each tour uses illustrative business data. No sign-ins, messages or mutations.
function demo(p) {
  return `<div class="tour" data-tour="${p.id}">
 <div class="sample-title"><span>${p.tour}</span><small>${p === connections ? 'Planned example' : 'Example'}</small></div>
 <div class="steps" aria-live="polite">${p.steps
   .map(
     ([title, text, key, value, k2, v2, k3, v3], i) => `<div class="step" ${i ? 'hidden' : ''}>
 <dl>${[
   [key, value],
   [k2, v2],
   [k3, v3],
 ]
   .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
   .join('')}</dl>
 <h3>${title}</h3><p>${text}</p></div>`,
   )
   .join('')}</div>
 <div class="controls" hidden><button class="prev" disabled>${arrow('left')}Back</button><span class="count">1 of 3</span><button class="next">Next step ${arrow()}</button></div></div>`
}
function home() {
  return `<section class="map" id="platform"><div class="wrap">
 <div><h1>Software for your apps and operations.</h1>
 <p>Give your applications a shared sign-in or messaging service. Run stores with Retail and workshops with Garage. Buy each product separately.</p>
 ${link('#products', 'Compare products', 'cta', 'down')}</div>
 ${blueprint(paths, root)}
 </div></section>${upcoming()}${productTable()}`
}
// The feature announcement stays outside the four purchasable products.
function detail(p) {
  const planned = p === connections
  const sections = planned
    ? [
        [
          'Authorise a specific exchange',
          'A business could give its customer portal permission to ask a dispatch application for an order’s delivery status.',
        ],
        [
          'Limit the response',
          'The dispatch application could return an expected delivery date while keeping its internal notes and other orders private.',
        ],
        [
          'Keep sign-in separate',
          'A customer signing in to the portal would still need the right to view that order. The applications would need their own permission to communicate.',
        ],
      ]
    : p.capabilities
  const content = `${sections.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('')}
 <details><summary>${planned ? 'Can we connect two applications today?' : p.question}</summary><p>${planned ? 'The feature is coming soon. The stock and delivery checks are examples of what we’re planning. Contact us to discuss the applications you would like to connect.' : p.answer}</p></details>
 ${planned ? '' : `<details><summary>Can I buy ${p.name} on its own?</summary><p>Yes. You can purchase Sankrav ${p.name} independently. Contact our sales team to discuss your requirements and pricing.</p></details>`}`
  const logo = planned
    ? ''
    : `<img class="product-mark" alt="Sankrav ${p.name}" src="assets/${p.id}-logo.svg">`
  const crumb = `<div class="crumb"><a href="./#products">All products</a><span>/</span>${planned ? 'Coming soon' : p.category}</div>`
  if (showcases[p.id]) {
    return `<section class="lead product-lead ${p.id}"><div class="wrap">${crumb}${showcase(p, logo, link, arrow)}</div></section>
      <section class="wrap features gap walkthrough"><div><h2>Inside Sankrav ${p.name}</h2>${demo(p)}</div><div>${content}</div></section>${upcoming()}`
  }
  const title = `<h1>${p.title}</h1><p>${planned ? p.summary : p.intro}</p>${enquire(p)}`
  const start = `<section class="lead"><div class="wrap">${crumb}
  <div class="detailhead"><div>${logo}${title}</div>${demo(p)}</div>
  </div></section>`
  const heading = planned ? 'How it could work' : 'Inside Sankrav ' + p.name
  return `${start}<section class="wrap features gap"><h2>${heading}</h2><div>${content}</div></section>${planned ? '' : upcoming()}`
}
function page(p) {
  const canonical = 'https://sankrav.com/' + (p ? href(p) : '')
  const title =
    p === connections
      ? 'Secure application connections | Coming soon | Sankrav'
      : p
        ? 'Sankrav ' + p.name + ' | ' + p.category
        : 'Sankrav | Identity, Messages, Retail and Garage'
  return `<!doctype html>
<html lang="en-IN" id="top"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${title}</title>
 <link rel="canonical" href="${canonical}">
 <meta property="og:type" content="website">
 <meta property="og:site_name" content="Sankrav">
 <meta property="og:url" content="${canonical}">
 <meta property="og:title" content="${title}">
 <meta name="description" content="${p ? p.summary : 'Explore four standalone products from Sankrav. Add single sign-on and messaging to your applications or manage retail stores and automotive workshops.'}">
 <link rel="icon" href="assets/${p && p !== connections ? p.id + '-' : ''}favicon.svg">
 <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
 <link rel="preload" href="assets/manrope.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="assets/base.css"><link rel="stylesheet" href="style.css">
 <script src="assets/site.js" defer></script>${showcases[p?.id] ? '<link rel="stylesheet" href="assets/showcase.css"><script src="assets/showcase.js" defer></script>' : ''}
 </head><body class="${p ? 'detail' : 'home'}">
 ${header()}
 <main id="main">${p ? detail(p) : home() + company()}</main>
 ${end(p)}
</body></html>`
}

save('index.html', page())
for (const product of [...products, connections]) save(href(product), page(product))
const pages = ['', ...products.map(href), href(connections)]
save(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((path) => `  <url><loc>https://sankrav.com/${path}</loc></url>`).join('\n')}
</urlset>`,
)
