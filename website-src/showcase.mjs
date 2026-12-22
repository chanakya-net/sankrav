export const showcases = {
  garage: {
    url: 'https://garage.sankrav.com/',
    heading: 'Every repair, from intake to handover.',
    copy: 'Track repairs at the service desk and on the workshop floor. Keep photos, estimates and customer approvals together on one job card.',
    scenes: [
      ['Job book', 'jobs', 'detail-dark'],
      ['Intake', 'job', 'edit-intake'],
      ['Estimate', 'work', 'work', [24, 47, 74, 17]],
      ['History', 'jobs', 'history'],
    ],
    screens: [
      ['jobs', 'Workshop job book', 'Web', 'Active repairs at Apex Motors, with vehicle numbers, assigned mechanics and due dates.'],
      ['detail-dark', 'Vehicle intake', 'Android', 'Job 1042 with the customer’s brake complaint, odometer reading and fuel level.'],
      ['work', 'Parts and labour', 'Web', 'A brake service estimate with parts and labour awaiting customer approval.'],
      ['book-light', 'Active jobs', 'Android', 'The mobile job book groups repairs by promised handover date.'],
      ['job', 'Repair details', 'Web', 'The assigned mechanic, handover date and inspection for job 1042.'],
      ['edit-intake', 'Intake form', 'Android', 'Record the odometer reading, fuel level and customer complaint.'],
      ['history', 'Job history', 'Android', 'The timeline for job 1042 records changes in assignment, progress and delays.'],
    ],
  },
  identity: {
    url: 'https://identity.sankrav.com/',
    heading: 'One sign-in across your applications.',
    copy: 'Register your apps, connect approved servers and test sign-in before launch. Customers and staff get one place to manage their account and devices.',
    scenes: [
      ['Onboarding','applications','setup1',[25.8,22.0,56.1,30.7]],
      ['Servers','servers','add',[24.6,14.6,58.5,41.4]],
      ['Sign-in','enter','security-blue',[25.6,14.9,70.7,12.3]],
      ['Account','home-indigo','devices-indigo',[27.8,40.8,34.1,26.6]],
    ],
    screens: [
      ['applications','Application directory','Admin','Publish an application or continue a saved registration for Willow Market.'],
      ['setup1','Application onboarding','Admin','First step of registration with the application, product and client names and the approved server.'],
      ['setup2','Sign-in and sign-out addresses','Admin','Configure the addresses where users return to Willow Market.'],
      ['setup6','Review the registration','Admin','Review the proposed registration and its connection details before submitting.'],
      ['servers','Server directory','Admin','Approved servers for Retail and Garage, with options to add and renew servers.'],
      ['add','Add a server','Admin','Server ID, owning team, certificate and connection fields in the server request form.'],
      ['enter','Sign in','Web','Password and text message sign-in options in the Lagoon palette.'],
      ['home-indigo','Account home','Web','Meera’s personal details, security and connected products.'],
      ['security-blue','Account security','Web','Password and authenticator settings.'],
      ['devices-indigo','Devices and connected apps','Web','Review browser sessions and connected products, including Sankrav Retail.'],
    ],
  },
}
showcases.retail = {
  heading: 'From checkout to stock control.',
  copy: 'Ring up a sale, spot low stock and order from suppliers. Follow sales and expenses across your shops from one dashboard.',
  scenes: [
    ['Checkout','counter','counter',[68.3,63.6,28.7,32.1]],
    ['Stock','stock','stock',[59.5,13.25,39,6.2]],
    ['Purchasing','orders','orders',[16.7,26.2,36.3,42.2]],
    ['Reports','retail-lagoon','retail-lagoon',[17.7,41.7,81,31.6]],
  ],
  screens: [
    ['counter','Point of sale','Web','A Willow Market cart with UPI selected, a discount and the total due.'],
    ['stock','Product inventory','Web','View quantities, prices and reorder status for ten products.'],
    ['orders','Purchase orders','Web','Track orders from draft to receipt across suppliers.'],
    ['retail-lagoon','Revenue and expenses','Web','A week of sales, stock and expenses at Willow Market.'],
  ],
}

export function showcase(p, logo, link, arrow) {
  const { url, heading, copy, scenes, screens } = showcases[p.id]
  const primary = url ? link(url, 'Sign in to ' + p.name, 'cta', 'ne') : ''
  const action = link('#contact', 'Request a demo', url ? 'textlink' : 'cta', 'down')
  const number = file => screens.findIndex(screen => screen[0] === file)
  const photo = file => `<img draggable="false" src="assets/screens/${file}.webp" alt="">`
  const scene = ([label, main, detail, crop], index) => {
    const [x,y,w,h] = crop || [0,0,100,100]
    const ratio = {setup1:850/1280,add:850/1280,'security-blue':692/1210,'devices-indigo':692/1210,counter:1020/1360,stock:870/1360,orders:870/1580,'retail-lagoon':926/1480,work:1010/1150}[detail] || 1
    const section = `--width:${10000/w}%;--x:${-x}%;--y:${-y}%;--aspect:${w/(h*ratio)}`
    return `<div class="scene scene-${main}" data-scene="${index}" ${index?'inert':'data-active'}>
      <button class="panel" data-open="${number(main)}" aria-label="Enlarge ${screens[number(main)][1]}">${photo(main)}</button>
      <button class="layer ${crop?'detail-cut':'handset'}" data-open="${number(detail)}" aria-label="Inspect ${screens[number(detail)][1]}">
      <span class="frame" style="${section}">${photo(detail)}</span></button>
    </div>`
  }
  return `<div class="showcase">
    <div class="pitch">${logo}<h1>${heading}</h1><p>${copy}</p>
      <div class="actions">${primary}${action}</div>
      <a href="assets/screens/${screens[0][0]}.webp" class="view" data-open="0">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>
        View all ${screens.length} screens
      </a>
    </div>
    <div class="portfolio" aria-label="Sankrav ${p.name} walkthrough" role="region" aria-roledescription="carousel">
      <div class="stage">${scenes.map(scene).join('')}</div>
      <div class="timeline" hidden>
        <button class="playback" aria-label="Pause walkthrough"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="pause" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="play" d="M6 3l15 9-15 9z"/></svg></button>
        ${scenes.map(([title],i)=>`<button class="chapter" aria-pressed="${i===0}"><span></span>${title}</button>`).join('')}
      </div>
    </div>
    <dialog aria-label="Sankrav ${p.name} screenshots" class="viewer">
      <div class="viewer-bar"><strong>Sankrav ${p.name}</strong><span>Sample data</span>
        <button type="button" class="zoom" aria-pressed="false">Zoom in</button>
        <button type="button" class="close" aria-label="Close screenshots"><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5L19 19M5 19L19 5"/></svg></button>
      </div>
      <div class="slides">${screens.map(([file,title,device,alt]) =>
        `<img src="assets/screens/${file}.webp" data-label="${title} · ${device}" alt="${alt}" hidden>`).join('')}</div>
      <div class="viewer-bar">
        <button type="button" aria-label="Previous screenshot" data-step="-1">${arrow('left')}</button>
        <div aria-live="polite"><strong></strong><small></small></div>
        <button type="button" aria-label="Next screenshot" data-step="1">${arrow()}</button>
      </div>
    </dialog>
  </div>`
}
