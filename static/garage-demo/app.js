import { dictionaries, localeNames } from './locales.js'

const settingsURL = new URL('settings.json',import.meta.url)
const config = await fetch(settingsURL).then(response => response.json()).catch(() => ({
  defaultLocale:'en', enabledLocales:['en','sk']
}))
const enabled = [...new Set(config.enabledLocales || [])].filter(code => Object.hasOwn(localeNames,code))
const activeLocales = enabled.length ? enabled : ['en']
let savedLocale
try { savedLocale = localStorage.getItem('garage-language') } catch { /* Use the configured language when storage is disabled. */ }
const locale = [savedLocale,config.defaultLocale,activeLocales[0]].find(code => activeLocales.includes(code))
const t = text => dictionaries[locale]?.[text] ?? text

function localizeText(node) {
  if (node.parentElement?.closest('[data-authored], [data-native], textarea, script, style')) return
  const content = node.textContent
  const translated = t(content.trim())
  if (translated !== content.trim()) node.textContent = content.replace(content.trim(),translated)
}

function localize(node) {
  if (locale === 'en') return
  if (node.nodeType === Node.TEXT_NODE) { localizeText(node); return }
  if (node.nodeType !== Node.ELEMENT_NODE) return
  const walker = document.createTreeWalker(node,NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) localizeText(walker.currentNode)
  for (const element of [node,...node.querySelectorAll('[aria-label], [placeholder], [title]')]) {
    for (const attribute of ['aria-label','placeholder','title']) {
      if (element.hasAttribute(attribute)) element.setAttribute(attribute,t(element.getAttribute(attribute)))
    }
  }
}

document.documentElement.lang = locale
const localizedNodes = new MutationObserver(events => {
  for (const event of events) for (const node of event.addedNodes) localize(node)
})
localizedNodes.observe(document.body,{childList:true,subtree:true})

const main = document.querySelector('#content')
const dialog = document.querySelector('#detail')
const noticeBox = document.querySelector('#notice')
const optionsMenu = document.querySelector('#garage-options')
const locationQuery = new URLSearchParams(location.search)
const browserMode = document.body.dataset.mode === 'browser'
const garageMode = locationQuery.get('view') === 'garage' || location.pathname === '/predajca'
document.body.dataset.view = garageMode ? 'studio' : 'showroom'
const base = new URL('.', import.meta.url)
const mediaUrl = name => new URL('media/' + name, base).href
const localMedia = key => browserMode ? browserStore?.media(key) : '/media/' + key
const home = browserMode ? base.href + 'index.html' : '/'
const garageLink = browserMode ? home + '?view=garage' : '/predajca'
const adminTab = new URLSearchParams(location.search).get('tab')
let browserStore
let cars = []
let leads = []
let selected = locationQuery.get('auto')
let tab = ['details','scene','sale','leads'].includes(adminTab) ? adminTab : 'details'
let stageOriginal = false
let pendingVehicle
let sceneRequest = 0
let pollTimer, noticeTimer, activePhoto, touchStart, audioContext
let outlinePoints = []
let music
let soundOn = false
const hasMusic = document.body.dataset.music === 'yes'
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const portraitViewport = matchMedia('(max-aspect-ratio: 1/1)')
const money = new Intl.NumberFormat(locale, {style:'currency', currency:'EUR', maximumFractionDigits:0})
const integer = new Intl.NumberFormat(locale)
const dateFormat = new Intl.DateTimeFormat(locale, {dateStyle:'medium', timeZone:'UTC'})
const motionPrompt = 'A locked medium-wide view of a stopped vehicle over a circular platform. In the first half-second, the whole rigid vehicle falls a tiny distance straight down until its tires touch the platform exactly at the last-frame location. Its suspension settles once. Its body, wheels, closed windows and unlit lamps hold their exact appearance. The vehicle and camera are completely still for the rest of the shot.'
const motionNegative = 'zoom, pan, rolling wheels, spinning rims, moving reflections, deforming car, new headlight, flashing lights, changing paint, camera shake, cuts, people, smoke, text'
const seedLabels = {Kombi:'Wagon',Kupé:'Coupe',Biela:'White',Čierna:'Black',Sivá:'Grey',Tmavosivá:'Dark grey',Strieborná:'Silver',Modrá:'Blue'}
const label = value => seedLabels[value] || value
const statuses = {draft:'Draft', published:'Listed', reserved:'Reserved', sold:'Sold'}
const fieldLabels = {
  brand:'Make', model:'Model', body:'Body style', color:'Colour', year:'Year', mileage:'Mileage (km)',
  fuel:'Fuel', gearbox:'Transmission', engine:'Engine', power:'Power', price:'Price (€)', vin:'VIN', description:'Listing description'
}
const e = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char])
const title = car => [car.brand, car.model || car.body].filter(Boolean).join(' ') || 'New vehicle'
const status = car => car.demo ? 'Demo vehicle' : statuses[car.status]
const labelDate = value => dateFormat.format(new Date(value.slice(0, 10) + 'T00:00:00Z'))
const kms = value => value == null || value === '' ? '—' : integer.format(value) + ' km'
const carNow = () => cars.find(car => car.id === selected)
const url = (name, id) => name === 'garage' ? garageLink : home + (id ? '?auto=' + encodeURIComponent(id) : '')

async function api(path, data) {
  if (browserMode) {
    browserStore ??= await import('./browser-store.js')
    return browserStore.request(path, data)
  }
  const response = await fetch('/api' + path, data === undefined ? {} : {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
  })
  const result = await response.json()
  if (!response.ok) throw Object.assign(new Error(result.error), {status:response.status})
  return result
}

function notice(message, bad = false) {
  clearTimeout(noticeTimer)
  noticeBox.textContent = t(message)
  noticeBox.classList.toggle('bad', bad)
  noticeBox.hidden = false
  noticeTimer = setTimeout(() => { noticeBox.hidden = true }, 4200)
}

function preview(car, thumb = false) {
  const key = car.approved?.[thumb ? 'thumb' : 'asset'] || car.cover || car.photos[0]
  return key ? localMedia(key) : mediaUrl('courtyard.webp')
}

function imageTag(src, alt, props = '') {
  return '<img src="' + e(src) + '" alt="' + e(alt) + '" ' + props + '>'
}

function badge(car) {
  return '<span class="status ' + e(car.demo ? 'neutral' : car.status) + '">' + e(status(car)) + '</span>'
}

function audioToggle(button) {
  soundOn = !soundOn
  button.setAttribute('aria-pressed', soundOn)
  button.textContent = soundOn ? 'Sound on' : 'Sound off'
  if (soundOn) {
    try { audioContext ??= new AudioContext(); void audioContext.resume().catch(() => {}) } catch { /* Sound effects are optional when Web Audio is unavailable. */ }
    tick()
    if (hasMusic) {
      music ??= new Audio(mediaUrl('night-drive.mp3'))
      music.volume = 0.24
      music.loop = true
      music.play().catch(() => notice('The soundtrack could not play. Menu sounds are on.'))
    }
  } else music?.pause()
}

function tick() {
  if (!soundOn || !audioContext || audioContext.state !== 'running') return
  const time = audioContext.currentTime
  const gain = audioContext.createGain()
  const tone = audioContext.createOscillator()
  tone.type = 'triangle'
  tone.frequency.setValueAtTime(330, time)
  tone.frequency.exponentialRampToValueAtTime(174, time + 0.07)
  gain.gain.setValueAtTime(0.04, time)
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.085)
  tone.connect(gain).connect(audioContext.destination)
  tone.start(time)
  tone.stop(time + 0.09)
}

function stageRendition(car, original = false) {
  const portrait = car.approved?.portrait
  const mobile = portraitViewport.matches
  const src = original ? localMedia(car.approved?.photo || car.cover || car.photos[0])
    : mobile && portrait ? localMedia(portrait) : preview(car)
  return {
    src,
    alt: title(car) + ' ' + t(original || !car.approved ? 'in the original photo' : 'in the garage'),
    fit: original || (mobile && !portrait) ? ' contain' : ''
  }
}

function stageHtml(car) {
  const {src,alt,fit} = stageRendition(car)
  return `<section id="stage" class="stage" aria-label="Selected vehicle photograph">
    <div class="stage-shot">
      ${imageTag(src, alt, 'class="stage-media' + fit + '" id="hero-poster" fetchpriority="high"')}
    </div>
  </section>`
}

function facts(car) {
  const values = [['Year',car.year],['Mileage',car.mileage == null ? null : kms(car.mileage)],['Engine',car.engine],['Power',car.power],['Fuel',car.fuel],['Transmission',car.gearbox],['Body style',car.body],['Colour',car.color],['VIN',car.vin]]
  return '<dl class="detail-facts">' + values
    .map(([key,value]) => '<div><dt>' + e(key) + '</dt><dd>' + e(label(value) || '—') + '</dd></div>').join('') + '</dl>'
}

function carPanel(car) {
  return `<section class="vehicle-panel" aria-label="Vehicle information">
    <div class="vehicle-identity" data-authored>
      <h1><span class="make">${e(car.brand || 'Vehicle')}</span>${e(car.model || car.body || 'Untitled')}</h1>
      ${car.price ? '<p class="vehicle-asking">' + money.format(car.price) + (car.status === 'reserved' ? ' · Reserved' : '') + '</p>' : ''}
    </div>
    <button class="vehicle-details" data-do="detail">Vehicle details</button>
  </section>`
}

function slotHtml() {
  return cars.map(car => `<button type="button" class="slot" data-car="${e(car.id)}" aria-pressed="${car.id === selected}" data-zone="slot">
    ${imageTag(preview(car,true),'')}
    <span data-authored><strong>${e(car.model || car.body || 'Untitled')}</strong><small>${e(car.brand)}</small></span>
  </button>`).join('')
}

function catalogue() {
  const search = document.querySelector('#filter-search')?.value || ''
  const body = document.querySelector('#filter-body')?.value || ''
  const needle = search.toLocaleLowerCase('en').trim()
  const matched = cars.filter(car => (!body || car.body === body)
    && [title(car),car.body,car.fuel,car.color].join(' ').toLocaleLowerCase('en').includes(needle))
  document.querySelector('#catalogue').innerHTML = matched.map(car => `<button class="card" type="button" data-car="${e(car.id)}" data-zone="catalogue">
    ${imageTag(preview(car,true),'','loading="lazy"')}
    <span class="card-info"><strong>${e(title(car))}</strong><span>${e(car.price ? money.format(car.price) : status(car))}</span></span>
  </button>`).join('') || '<p class="empty">No vehicles match these filters.</p>'
}

async function renderShowroom() {
  document.querySelector('#nav-garage').setAttribute('aria-current','page')
  cars = (await api('/showroom')).cars
  if (!carNow()) selected = cars[0]?.id
  const car = carNow()
  if (!car) optionsMenu.querySelectorAll('[data-showroom-only]').forEach(node => {node.hidden = true})
  main.innerHTML = `<div class="game-screen">
    ${car ? `<div id="showcase" class="garage">${stageHtml(car)}${carPanel(car)}</div>
    <div class="vehicle-picker">
      ${cars.length > 1 ? '<button class="step" data-do="prev" aria-label="Previous vehicle">‹</button>' : ''}
      <div class="slots" id="slots" role="group" aria-label="Vehicle selection">${slotHtml()}</div>
      ${cars.length > 1 ? '<button class="step" data-do="next" aria-label="Next vehicle">›</button>' : ''}
    </div>` : '<section class="board empty"><p>No cars in the showroom.</p><a class="btn primary" href="' + e(garageLink) + '">Add a vehicle</a></section>'}
  </div>`
  if (car) updateOriginalControl(car)
}

function installScene(image, animate) {
  const shot = document.querySelector('.stage-shot')
  const current = document.querySelector('#hero-poster')
  for (const old of [...shot.children]) {
    if (old !== current) old.remove()
  }
  current?.classList.remove('scene-enter')
  current?.removeAttribute('id')
  image.id = 'hero-poster'
  if (animate && current && !reducedMotion.matches) {
    image.classList.add('scene-enter')
    image.addEventListener('animationend', () => {
      current.remove()
      image.classList.remove('scene-enter')
    }, {once:true})
  } else current?.remove()
  shot.append(image)
}

async function loadScene(car, original = false) {
  const {src,alt,fit} = stageRendition(car,original)
  const image = new Image()
  image.className = 'stage-media' + fit
  image.alt = alt
  image.src = src
  await image.decode()
  return image
}

async function selection(id, focus = false) {
  if (pendingVehicle === id) return
  const car = cars.find(candidate => candidate.id === id)
  if (!car) return
  const request = ++sceneRequest
  pendingVehicle = id
  if (id === selected) { pendingVehicle = null; return }
  let image
  try { image = await loadScene(car) } catch {
    if (request === sceneRequest) {
      pendingVehicle = null
      notice('The vehicle photo could not be loaded.',true)
    }
    return
  }
  if (request !== sceneRequest) return
  pendingVehicle = null
  selected = id
  stageOriginal = false
  history.replaceState(null,'',url('showroom',id))
  installScene(image,true)
  document.querySelector('.vehicle-panel').outerHTML = carPanel(car)
  const slots = document.querySelector('#slots')
  for (const button of slots.querySelectorAll('.slot')) button.setAttribute('aria-pressed',button.dataset.car === id)
  const current = slots.querySelector('[aria-pressed="true"]')
  if (current) {
    const box = current.getBoundingClientRect()
    const rail = slots.getBoundingClientRect()
    if (box.left < rail.left) slots.scrollLeft += box.left - rail.left
    if (box.right > rail.right) slots.scrollLeft += box.right - rail.right
    if (focus) current.focus({preventScroll:true})
  }
  updateOriginalControl(car)
  tick()
}

function cycle(delta, focus = false) {
  if (cars.length < 2) return
  const index = cars.findIndex(car => car.id === (pendingVehicle || selected))
  return selection(cars[(index + delta + cars.length) % cars.length].id, focus)
}

function updateOriginalControl(car) {
  const button = optionsMenu.querySelector('[data-do="origin"]')
  button.hidden = !car.approved || !car.photos.length
  button.textContent = stageOriginal ? 'View garage scene' : 'View original photo'
}

async function showOrigin() {
  const car = carNow()
  if (!car?.photos.length) return
  const original = !stageOriginal
  const request = ++sceneRequest
  pendingVehicle = null
  try {
    const image = await loadScene(car,original)
    if (request !== sceneRequest) return
    stageOriginal = original
    installScene(image,true)
    updateOriginalControl(car)
    tick()
  } catch {
    if (request === sceneRequest) notice('The vehicle photo could not be loaded.',true)
  }
}

function openInventory() {
  const bodyOptions = [...new Set(cars.map(car => car.body).filter(Boolean))].sort()
    .map(body => `<option value="${e(body)}">${e(label(body))}</option>`).join('')
  dialog.innerHTML = `<div class="dialog-intro"><h2 id="inventory-title">Find a car</h2>
    <button data-do="close" class="btn close" aria-label="Close" type="button">×</button></div>
    <div class="filter"><label>Search<input id="filter-search" type="search" placeholder="Make or model" autofocus></label>
    <label>Body style<select id="filter-body"><option value="">All</option>${bodyOptions}</select></label></div>
    <div id="catalogue" class="catalogue"></div>`
  dialog.setAttribute('aria-labelledby','inventory-title')
  catalogue()
  dialog.showModal()
}

function openDetail(car, inquiry = false) {
  if (!car) return
  const ask = car.status === 'published'
  dialog.innerHTML = `<div class="dialog-intro"><div><p class="eyebrow">${inquiry ? 'Viewing' : 'Vehicle details'}</p><h2 id="dialog-title" data-authored>${e(title(car))}</h2></div>
    <button data-do="close" class="btn close" aria-label="Close" type="button">×</button></div>
  ${inquiry ? `<form id="inquiry-form" class="form-stack" data-car="${e(car.id)}"><p class="hint">${browserMode ? 'Demo only. Use fictional contact details. This inquiry stays in this browser.' : 'Your contact details go to the dealer inbox.'}</p>
    <label>Name<input name="name" autocomplete="${browserMode ? 'off' : 'name'}" required maxlength="80"></label>
    <label>Email or phone<input name="contact" autocomplete="off" required maxlength="150"></label>
    <label>Message<textarea name="message" maxlength="1400" placeholder="When would you like to see the car?"></textarea></label>
    <p class="error" role="alert" hidden></p><button class="btn primary" type="submit">${browserMode ? 'Save demo inquiry' : 'Send inquiry'}</button></form>` : `<div class="detail-grid">
    <div>${imageTag(localMedia(car.photos[0]), title(car), 'id="detail-photo" class="detail-photo"')}
      <div class="gallery-strip" aria-label="Original photos">${car.photos.map((photo,i) => `<button data-gallery="${e(photo)}" aria-label="Photo ${i+1}" aria-pressed="${i === 0}">${imageTag(localMedia(photo),'')}</button>`).join('')}</div></div>
    <div class="form-stack">${badge(car)}${facts(car)}
      ${car.modelProvisional ? '<p class="hint">Model suggested from the photo.</p>' : ''}
      ${(car.translations?.[locale] || car.description) ? '<p class="copy" data-authored>' + e(car.translations?.[locale] || car.description) + '</p>' : ''}
      ${car.price ? '<p class="price">' + money.format(car.price) + '</p>' : ''}
      ${ask ? '<button class="btn primary" data-do="inquiry">Book a viewing</button>' : ''}
    </div></div>`}`
  dialog.setAttribute('aria-labelledby','dialog-title')
  if (!dialog.open) dialog.showModal()
}

function inspectScene(car) {
  if (!car) return
  let prompt = motionPrompt, negative = motionNegative
  try {
    const saved = JSON.parse(localStorage.getItem('garage-motion:' + car.id))
    if (saved) ({prompt,negative} = saved)
  } catch { /* Keep the default prompts if saved settings cannot be read. */ }
  dialog.innerHTML = `<div class="dialog-intro"><div><p class="eyebrow">Scene inspector</p>
    <h2 id="inspect-title" data-authored>${e(title(car))}</h2></div><button data-do="close" class="btn close" aria-label="Close">×</button></div>
    <div class="compare">
      <figure>${imageTag(localMedia(car.approved?.photo || car.cover || car.photos[0]), 'Original vehicle photo')}<figcaption>Original photo</figcaption></figure>
      <figure>${imageTag(preview(car),'Showroom scene')}<figcaption>Showroom scene</figcaption></figure>
    </div>
    <form id="prompt-form" class="form-stack" data-car="${e(car.id)}">
      <p class="hint">LTX-2.5 experiment · raised first frame, exact parked last frame. Edits are notes for a future render and stay in this browser.</p>
      <label>Motion prompt<textarea name="prompt" maxlength="2000">${e(prompt)}</textarea></label>
      <label>Negative prompt<textarea name="negative" maxlength="800">${e(negative)}</textarea></label>
      <p class="error" role="alert" hidden></p>
      <div class="actions"><button class="btn primary" type="submit">Save prompt notes</button>
      ${browserMode ? '<a class="btn" href="' + e(mediaUrl('credits/index.html')) + '" target="_blank" rel="noopener">Asset credits</a>' : ''}</div>
    </form>`
  dialog.setAttribute('aria-labelledby','inspect-title')
  if (!dialog.open) dialog.showModal()
}

function updateCar(car) {
  const index = cars.findIndex(candidate => candidate.id === car.id)
  if (index === -1) cars.push(car)
  else cars[index] = car
}

async function change(action, data) {
  const key = selected
  const car = await api('/cars/' + key + '/' + action, data)
  updateCar(car)
  return car
}

function renderLogin() {
  main.innerHTML = `<section class="form-panel narrow">
    <p class="eyebrow">Private access</p><h1>Dealer studio</h1>
    <form id="login" class="form-stack">
      <label>Access code<input type="password" name="code" required autocomplete="current-password" autofocus></label>
      <p class="error" role="alert" hidden></p>
      <button class="btn primary" type="submit">Open studio</button>
    </form></section>`
}

async function loadAdmin() {
  const data = await api('/admin')
  cars = data.cars
  leads = data.leads
  if (!carNow()) selected = cars[0]?.id
}

function renderAdmin() {
  const car = carNow()
  const leadCount = leads.filter(lead => !lead.handled).length
  main.innerHTML = `<div class="profile-intro"><div><p class="eyebrow">${browserMode ? 'Demo · This browser only' : 'Private workspace'}</p><h1>Dealer studio</h1></div>
    <div class="actions"><button class="btn primary" data-do="new">+ Add vehicle</button>${browserMode ? '' : '<button class="btn" data-do="logout">Sign out</button>'}</div></div>
    <div class="admin-grid">
      <aside class="admin-panel"><h2>Vehicles</h2><div class="admin-list">${cars.map(item => `<button data-admin-car="${e(item.id)}" aria-pressed="${item.id === selected}"><span class="vehicle-name">${e(title(item))}</span><small>${e(status(item))}</small></button>`).join('') || '<p class="hint">Add your first vehicle.</p>'}</div></aside>
      <section class="admin-panel">
        <div class="admin-tabs" role="group" aria-label="Dealer studio tools">
          ${[['details','Details'],['scene','Photos and scene'],['sale','Listings'],['leads','Inquiries' + (leadCount ? ' (' + leadCount + ')' : '')]]
            .map(([key,label]) => `<button class="btn" type="button" data-tab="${key}" aria-pressed="${tab === key}" ${!car && key !== 'leads' ? 'disabled' : ''}>${e(label)}</button>`).join('')}
        </div>
        <div id="admin-view" class="form-stack"></div>
      </section>
    </div>`
  renderAdminView()
}

function renderAdminView() {
  clearTimeout(pollTimer)
  const view = document.querySelector('#admin-view')
  if (!view) return
  const car = carNow()
  const panels = {details:detailsPanel, scene:scenePanel, sale:salePanel}
  view.innerHTML = tab === 'leads' ? leadsPanel() : car ? panels[tab](car) : '<p class="empty">Select or add a vehicle.</p>'
  if (tab === 'scene' && car?.scene.state === 'working') pollTimer = setTimeout(pollScene, 1800)
}

function heading(car, label) {
  return `<div class="subheading"><div><p class="eyebrow">${e(label)}</p><h2>${e(title(car))}</h2></div>${badge(car)}</div>`
}

function detailsPanel(car) {
  return heading(car,'Vehicle details') + `<form id="details-form" data-fields-rev="${car.fieldsRev}" class="form-grid">
    ${Object.entries(fieldLabels).map(([key,label]) => key === 'description'
      ? `<label class="full">${label}<textarea name="${key}" maxlength="2500">${e(car[key])}</textarea></label>`
      : `<label>${label}<input name="${key}" ${['price','mileage','year'].includes(key) ? 'type="number" min="' + (key === 'year' ? 1950 : key === 'price' ? 1 : 0) + '"' : 'maxlength="' + (key === 'vin' ? 17 : 65) + '"'} value="${e(car[key])}"></label>`).join('')}
    <p class="hint full">Listing details appear in the showroom after you publish or update the listing.</p>
    <p role="alert" class="error full" hidden></p><div class="actions full"><button class="btn primary" type="submit">Save details</button>${browserMode ? '' : '<button class="btn" type="submit" value="translate">Draft listing copy</button>'}</div>
  </form>${car.translations ? `<div class="form-stack">
    <h2>Listing drafts</h2><p class="hint">Review these drafts before publishing the listing.</p>
    ${activeLocales.filter(code => car.translations[code]).map(code => `<article class="lead">
      <strong lang="${code}" data-native>${e(localeNames[code])}</strong>
      <p lang="${code}" class="copy" data-authored>${e(car.translations[code])}</p>
    </article>`).join('')}</div>` : ''}`
}

function scenePanel(car) {
  const scene = car.scene
  if (!car.photos.includes(activePhoto)) activePhoto = scene.photo || car.approved?.photo || car.photos[0]
  const selectedPhoto = scene.state === 'review' ? scene.photo : activePhoto
  const proposed = scene.state === 'review' ? scene.asset : car.approved?.asset
  const original = selectedPhoto ? localMedia(selectedPhoto) : null
  const source = original ? `<figure>${imageTag(original, 'Original photo ' + title(car))}<figcaption>Original photo</figcaption></figure>` : ''
  return heading(car,'Photos and showroom scene') + `
    <form id="upload-form" class="form-stack"><label>Vehicle photos<input type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple required></label>
      <p class="hint">JPG, PNG or WebP. Up to 12 photos, 10 MB each.</p><p class="error" role="alert" hidden></p>
      <div class="actions"><button class="btn" type="submit">Upload photos</button></div></form>
    ${car.photos.length ? `<hr class="separator"><h2>Choose source photo</h2>
    <div class="photo-pick">${car.photos.map((photo,i) => `<button class="photo-choice" aria-pressed="${photo === activePhoto}" data-photo="${e(photo)}">
      ${imageTag(localMedia(photo),'')}<span>Photo ${i+1}</span></button>`).join('')}</div>
    <div class="actions">
      ${browserMode ? '' : '<button class="btn primary" data-do="suggest" ' + (scene.state === 'working' ? 'disabled' : '') + '>Propose scene</button>'}
      <button class="btn" data-do="outline" ${scene.state === 'working' ? 'disabled' : ''}>${browserMode ? 'Outline car and propose scene' : 'Outline car manually'}</button>
      <button class="btn text danger" data-do="remove-photo">Remove selected photo</button>
    </div>
    <div id="outline" class="outline-box" hidden></div>
    ${scene.state === 'working' ? '<p role="status" class="hint">Preparing scene…</p>' : ''}
    ${scene.state === 'failed' ? '<p role="alert" class="error">' + e(scene.message) + '</p>' : ''}
    <div class="compare">${source}${proposed ? `<figure>${imageTag(localMedia(proposed),'Vehicle in the garage scene')}<figcaption>${scene.state === 'review' ? 'Scene proposal' : 'Approved scene'}</figcaption></figure>` : ''}</div>
    <div class="actions">
      ${scene.state === 'review' ? '<button class="btn primary" data-do="approve">Approve scene</button>' : ''}
      ${scene.state === 'review' || car.approved ? '<button class="btn" data-do="original">Use original photo</button>' : ''}
    </div>` : ''}
    ${browserMode ? '<p class="hint">This demo builds the scene in your browser. Place points around the body and wheels in order.</p>' : '<p class="hint">Local ComfyUI uses BiRefNet for the cutout. Check the wheels, windows and reflections before approval.</p>'}`
}

function salePanel(car) {
  return heading(car, 'Sale settings') + `
    <p class="hint">Publish the listing with the original photo or an approved showroom scene. The listing keeps its current details until you update it.</p>
    <div class="actions"><button class="btn" data-tab="details">Edit details</button><button class="btn" data-tab="scene">Review photos and scene</button></div>
    <hr class="separator">
    <div class="actions">
      <button class="btn primary" data-sale="publish">${car.status === 'published' ? 'Update listing' : 'Publish listing'}</button>
      ${car.status === 'published' ? '<button class="btn" data-sale="reserve">Reserve</button>' : ''}
      ${['published','reserved'].includes(car.status) ? '<button class="btn" data-sale="draft">Unlist</button><button class="btn danger" data-sale="sold">Mark as sold</button>' : ''}
    </div>${car.demo ? '<p class="hint">Complete the listing fields to turn the demo into a listing.</p>' : ''}`
}

function leadsPanel() {
  return '<h2>Viewing inquiries</h2>' + (leads.map(lead => `<article class="lead"><div class="lead-head">
    <strong>${e(lead.vehicle)}</strong><span class="status ${lead.handled ? 'neutral' : ''}">${lead.handled ? 'Handled' : 'New'}</span></div>
    <p>${e(lead.name)} · ${e(lead.contact)}</p><p class="copy">${e(lead.message)}</p><time class="hint" datetime="${e(lead.created)}">${labelDate(lead.created)}</time>
    <div><button class="btn" data-lead="${e(lead.id)}">${lead.handled ? 'Reopen inquiry' : 'Mark as handled'}</button></div></article>`).join('') ||
    '<p class="hint">Inquiries from the showroom appear here.</p>')
}

async function pollScene() {
  try {
    const current = selected
    const result = await api('/admin')
    const car = result.cars.find(item => item.id === current)
    if (selected !== current || tab !== 'scene' || !car) return
    updateCar(car)
    renderAdminView()
  } catch (error) { notice(error.message, true) }
}

function openOutline() {
  const container = document.querySelector('#outline')
  container.hidden = false
  outlinePoints = []
  container.innerHTML = `<p class="hint">Place points around the body, including the bottom of each visible wheel.</p><canvas id="outline-canvas" tabindex="0" aria-label="Place points around the car outline"></canvas>
    <div class="actions"><button class="btn" data-do="undo-outline">Undo point</button><button class="btn primary" data-do="compose-outline">Build scene from outline</button></div>`
  const canvas = container.querySelector('canvas')
  const photo = new Image()
  photo.onload = () => {
    canvas.width = Math.min(950,photo.naturalWidth)
    canvas.height = Math.round(canvas.width * photo.naturalHeight/photo.naturalWidth)
    const context = canvas.getContext('2d')
    const draw = () => {
      context.drawImage(photo,0,0,canvas.width,canvas.height)
      if (!outlinePoints.length) return
      context.beginPath()
      outlinePoints.forEach(([x,y], index) => context[index ? 'lineTo' : 'moveTo'](x*canvas.width,y*canvas.height))
      context.closePath()
      context.lineWidth = 2
      context.strokeStyle = '#defb58'
      context.fillStyle = '#defb5833'
      context.fill()
      context.stroke()
      for (const [x,y] of outlinePoints) {
        context.beginPath()
        context.arc(x*canvas.width,y*canvas.height,3,0,Math.PI*2)
        context.fillStyle = '#defb58'
        context.fill()
      }
    }
    canvas.addEventListener('click', event => {
      const box = canvas.getBoundingClientRect()
      if (outlinePoints.length < 90) outlinePoints.push([(event.clientX-box.left)/box.width,(event.clientY-box.top)/box.height])
      draw()
    })
    canvas.addEventListener('outline-change',draw)
    draw()
  }
  photo.src = localMedia(activePhoto)
}

async function handleClick(event) {
  if (optionsMenu.open && !optionsMenu.contains(event.target)) optionsMenu.open = false
  const button = event.target.closest('button')
  if (!button) return
  const {car, zone, do: action, adminCar, photo, tab: nextTab, sale, gallery, lead} = button.dataset
  if (car) {
    if (zone === 'catalogue') dialog.close()
    return selection(car, true)
  }
  if (action === 'sound') return audioToggle(button)
  if (button.closest('.options-panel')) {
    optionsMenu.open = false
    optionsMenu.querySelector('summary').focus({preventScroll:true})
  }
  if (action === 'prev' || action === 'next') return cycle(action === 'prev' ? -1 : 1)
  if (action === 'origin') return showOrigin()
  if (action === 'inventory') return openInventory()
  if (action === 'detail' || action === 'inquiry') return openDetail(carNow(),action === 'inquiry')
  if (action === 'inspect') return inspectScene(carNow())
  if (action === 'close') return dialog.close()
  if (gallery) {
    document.querySelector('#detail-photo').src = localMedia(gallery)
    for (const item of dialog.querySelectorAll('[data-gallery]')) item.setAttribute('aria-pressed',item === button)
    return
  }
  if (adminCar) {
    selected = adminCar
    activePhoto = null
    renderAdmin()
    return
  }
  if (nextTab) {
    tab = nextTab
    renderAdmin()
    return
  }
  if (photo) {
    activePhoto = photo
    renderAdminView()
    return
  }
  if (action === 'outline') return openOutline()
  if (action === 'undo-outline') {
    outlinePoints.pop()
    return document.querySelector('#outline-canvas').dispatchEvent(new Event('outline-change'))
  }
  if (!action && !sale && !lead) return
  button.disabled = true
  try {
    if (action === 'new') {
      const created = await api('/cars',{})
      updateCar(created)
      selected = created.id
      activePhoto = null
      tab = 'details'
    } else if (action === 'logout') {
      await api('/logout',{})
      return renderLogin()
    } else if (action === 'suggest' || action === 'compose-outline') {
      if (action === 'compose-outline' && outlinePoints.length < 5) throw new Error('Place at least five points around the car.')
      await change('scene',{photo:activePhoto,...(action === 'compose-outline' ? {points:outlinePoints} : {})})
    } else if (action === 'approve') {
      await change('approve',{asset:carNow().scene.asset})
      notice('Scene approved. Update the listing to make it visible in the showroom.')
    } else if (action === 'original') {
      await change('original',{photo:activePhoto})
      notice('Original photo selected.')
    } else if (action === 'remove-photo') {
      await change('remove-photo',{photo:activePhoto})
      activePhoto = null
    } else if (sale) {
      await change('status',{action:sale,publicationRev:carNow().publicationRev})
      notice({publish:'Listing published to the showroom.',reserve:'Vehicle reserved.',draft:'Vehicle unlisted.',sold:'Vehicle marked sold.'}[sale])
    } else if (lead) {
      const record = leads.find(item => item.id === lead)
      const revised = await api('/inquiries/' + lead,{handled:!record.handled})
      leads = leads.map(item => item.id === lead ? revised : item)
    }
    renderAdmin()
  } catch (error) {
    notice(error.message,true)
  } finally { button.disabled = false }
}

function readFile(file) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result.split(',')[1])
    reader.onerror = () => reject(new Error('The photo could not be read.'))
    reader.readAsDataURL(file)
  })
}

async function handleSubmit(event) {
  const form = event.target
  if (!(form instanceof HTMLFormElement)) return
  event.preventDefault()
  const errorNode = form.querySelector('.error')
  const submit = event.submitter || form.querySelector('button[type="submit"]')
  if (form.dataset.busy) return
  form.dataset.busy = 'yes'
  if (errorNode) errorNode.hidden = true
  submit.disabled = true
  const data = Object.fromEntries(new FormData(form))
  try {
    if (form.id === 'prompt-form') {
      localStorage.setItem('garage-motion:' + form.dataset.car, JSON.stringify(data))
      return notice('Prompt notes saved.')
    } else if (form.id === 'login') {
      await api('/login',data)
      await loadAdmin()
    } else if (form.id === 'inquiry-form') {
      await api('/inquiries',{...data,car:form.dataset.car})
      dialog.close()
      return notice(browserMode || carNow()?.demo ? 'Demo inquiry saved.' : 'Inquiry sent. Thank you.')
    } else if (form.id === 'details-form') {
      const saved = await change('details',{...data, fieldsRev:Number(form.dataset.fieldsRev)})
      if (submit.value === 'translate') {
        submit.textContent = 'Drafting translations…'
        updateCar(await api('/cars/' + saved.id + '/translate',{fieldsRev:saved.fieldsRev}))
        notice('Listing drafts are ready.')
      } else notice('Details saved.')
    } else if (form.id === 'upload-form') {
      const list = [...form.elements.photos.files]
      if (list.some(file => file.size > 10 * 1024 * 1024)) throw new Error('Each photo can be up to 10 MB.')
      if (list.length + carNow().photos.length > 12) throw new Error('You can add up to 12 photos per vehicle.')
      const carId = selected
      let updated
      for (const [index,file] of list.entries()) {
        submit.textContent = `Uploading ${index+1}/${list.length}…`
        updated = await api('/cars/' + carId + '/photo',{image:await readFile(file),type:file.type})
        updateCar(updated)
      }
      if (carId === selected && updated) activePhoto = updated.photos.at(-1)
      notice('Photos saved.')
    }
    renderAdmin()
  } catch (error) {
    if (errorNode && errorNode.isConnected) { errorNode.textContent = t(error.message); errorNode.hidden = false }
    else notice(error.message,true)
  } finally {
    delete form.dataset.busy
    if (submit.value === 'translate') submit.textContent = 'Draft listing copy'
    submit.disabled = false
    if (form.id === 'upload-form') submit.textContent = 'Upload photos'
  }
}

document.addEventListener('click',event => { void handleClick(event) })
document.addEventListener('submit',event => { void handleSubmit(event) })
document.addEventListener('input',event => {
  if (['filter-search','filter-body'].includes(event.target.id)) catalogue()
})
document.addEventListener('keydown',event => {
  if (optionsMenu.open && event.key === 'Escape') {
    optionsMenu.open = false
    optionsMenu.querySelector('summary').focus()
  }
  if (!garageMode && !dialog.open && !optionsMenu.open && !event.altKey && !event.ctrlKey && !event.metaKey &&
      ['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault()
    cycle(event.key === 'ArrowLeft' ? -1 : 1,true)
  }
})
main.addEventListener('touchstart',event => {
  if (event.target.closest('#stage')) touchStart = event.changedTouches[0].clientX
},{passive:true})
main.addEventListener('touchend',event => {
  if (touchStart == null) return
  const delta = event.changedTouches[0].clientX - touchStart
  touchStart = null
  if (Math.abs(delta) > 48) cycle(delta > 0 ? -1 : 1)
},{passive:true})
portraitViewport.addEventListener('change', async () => {
  const car = carNow()
  if (!car || garageMode) return
  const next = pendingVehicle
  const request = ++sceneRequest
  pendingVehicle = null
  try {
    const image = await loadScene(car,stageOriginal)
    if (request !== sceneRequest) return
    installScene(image,false)
    if (next) await selection(next)
  } catch { /* Keep the previous image if the new orientation fails to load. */ }
})

const languagePicker = document.querySelector('#garage-language')
for (const code of activeLocales) {
  const option = document.createElement('option')
  option.value = code
  option.textContent = localeNames[code]
  option.lang = code
  option.dataset.native = 'yes'
  languagePicker.append(option)
}
languagePicker.value = locale
languagePicker.addEventListener('change', () => {
  try { localStorage.setItem('garage-language',languagePicker.value) } catch { /* Reload with the configured language if storage is unavailable. */ }
  location.reload()
})
optionsMenu.hidden = false
localize(document.body)

if (browserMode) {
  const siteHome = document.querySelector('#site-home')
  siteHome.href = new URL('../',base).href
  siteHome.querySelector('img').src = new URL('../mechanimous-rune.png',base).href
  siteHome.hidden = false
  document.querySelector('#garage-credits').hidden = false
}
document.querySelector('#nav-garage').href = home
document.querySelector('#nav-seller').href = garageLink

try {
  if (garageMode) {
    document.querySelector('#nav-seller').setAttribute('aria-current','page')
    try { await loadAdmin(); renderAdmin() } catch (error) { if (error.status === 401) renderLogin(); else throw error }
  } else await renderShowroom()
} catch (error) {
  main.innerHTML = '<p role="alert" class="empty">' + e(error.message) + '</p>'
}
