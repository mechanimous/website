const DB_NAME = 'mechanimous-garage'
const FETCH_DATA = new URL('media/inventory.json',import.meta.url)
const BACKDROP = new URL('media/night-backdrop.webp',import.meta.url)
const FIELDS = ['brand','model','body','color','year','mileage','fuel','gearbox','engine','power','price','vin','description']
const REQ = ['brand','model','body','year','price','mileage','fuel','gearbox']
const liveFields = [...FIELDS,'photos','cover','approved','id','status','demo','modelProvisional']
const urls = new Map()
let serial = Promise.resolve()
let database

export const media = key => key?.startsWith('local:') ? urls.get(key) : key

function reject(message,status=400) {
  throw Object.assign(new Error(message),{status})
}

function db() {
  database ??= new Promise((resolve,fail) => {
    const request = indexedDB.open(DB_NAME,1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore('garage')
      request.result.createObjectStore('photos')
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => fail(new Error('Your browser did not allow local storage.'))
  })
  return database
}

function get(database,store,id) {
  return new Promise((resolve,fail) => {
    const request = database.transaction(store).objectStore(store).get(id)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => fail(new Error('Local data could not be loaded.'))
  })
}

function save(database,state,assets=[]) {
  return new Promise((resolve,fail) => {
    const transaction = database.transaction(['garage','photos'],'readwrite')
    for (const [id,blob] of assets) transaction.objectStore('photos').put(blob,id)
    transaction.objectStore('garage').put(state,'state')
    transaction.oncomplete = () => resolve()
    transaction.onabort = () => fail(new Error('Changes could not be saved. Check your browser storage.'))
  })
}

function newCar(id) {
  return {id,status:'draft',fieldsRev:0,publicationRev:0,demo:false,photos:[],cover:null,approved:null,
    scene:{state:'empty'},journal:[],rules:{},...Object.fromEntries(FIELDS.map(key => [key,'']))}
}

function snapshot(car) {
  return Object.fromEntries(liveFields.map(key => [key,car[key]]))
}

async function initialState(database) {
  const response = await fetch(FETCH_DATA)
  if (!response.ok) reject('Demo vehicles could not be loaded.')
  const items = await response.json()
  const cars = items.map(item => {
    const original = './media/' + item.id + '-original.webp'
    const car = {...newCar(item.id),...item,demo:true,status:'published',photos:[original],cover:original,
      approved:{photo:original,asset:'./media/' + item.id + '-scene.webp',
        thumb:'./media/' + item.id + '-thumb.webp',motion:'./media/' + item.id + '-motion.webm'}}
    return car
  })
  const state = {cars,showroom:cars.map(snapshot),leads:[]}
  await save(database,state)
  return state
}

async function prepareMedia(database,state) {
  const ids = new Set()
  for (const car of [...state.cars,...state.showroom]) {
    for (const asset of [...car.photos,car.approved?.asset,car.approved?.thumb,car.scene?.asset]) {
      if (asset?.startsWith('local:')) ids.add(asset)
    }
  }
  for (const id of ids) {
    if (!urls.has(id)) {
      const data = await get(database,'photos',id)
      if (data) urls.set(id,URL.createObjectURL(data))
    }
  }
  for (const [id,url] of urls) {
    if (!ids.has(id)) {
      URL.revokeObjectURL(url)
      urls.delete(id)
    }
  }
}

function clean(value,length=65) {
  if (typeof value !== 'string' || value.trim().length > length) reject('Check the length of the fields.')
  return value.trim()
}

function number(value,min,max) {
  if (value == null || value === '') return null
  if (!/^\d+$/.test(String(value)) || Number(value)<min || Number(value)>max) reject(`Enter a whole number from ${min} do ${max}.`)
  return Number(value)
}

function storeBlob(assets,blob) {
  const id = 'local:' + crypto.randomUUID()
  assets.push([id,blob])
  return id
}

async function bitmap(input) {
  try { return await createImageBitmap(input) } catch { reject('Use a readable JPG, PNG or WebP photo.') }
}

function toBlob(canvas) {
  return new Promise((resolve,fail) => canvas.toBlob(blob => blob ? resolve(blob)
    : fail(new Error('The photo could not be saved.')), 'image/webp',0.94))
}

async function normalizePhoto(data) {
  if (!['image/jpeg','image/png','image/webp'].includes(data.type)) reject('Choose a JPG, PNG or WebP file.')
  const image = await bitmap(new Blob([Uint8Array.from(atob(data.image),char => char.charCodeAt(0))],{type:data.type}))
  if (image.width * image.height > 40000000) { image.close(); reject('The photo is too large.') }
  const factor = Math.min(1,1900 / Math.max(image.width,image.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width*factor)
  canvas.height = Math.round(image.height*factor)
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height)
  image.close()
  return toBlob(canvas)
}

async function candidate(photo,points) {
  if (!Array.isArray(points) || points.length < 5 || points.length > 90 ||
      points.some(point => point.length !== 2 || point.some(value => !Number.isFinite(value) || value<0 || value>1))) {
    reject('Place at least five points around the car in order.')
  }
  const [source, background] = await Promise.all([fetch(media(photo) || photo),fetch(BACKDROP)])
  if (!source.ok || !background.ok) reject('The photo or background could not be loaded.')
  const [original,plate] = await Promise.all([source.blob().then(bitmap),background.blob().then(bitmap)])
  try {
    const canvas = document.createElement('canvas')
    canvas.width = 1260; canvas.height = 840
    const ctx = canvas.getContext('2d')
    ctx.drawImage(plate,0,0,canvas.width,canvas.height)
    const xs = points.map(([x]) => x), ys = points.map(([,y]) => y)
    const x = Math.min(...xs), y = Math.min(...ys)
    const width = Math.max(...xs)-x, height = Math.max(...ys)-y
    if (width*height < .04) reject('The outline is too small. Trace the whole car.')
    const scale = Math.min(1000/(original.width*width),465/(original.height*height))
    const fitWidth = original.width*width*scale, fitHeight = original.height*height*scale
    const dx = (canvas.width-fitWidth)/2, dy = 705-fitHeight
    ctx.fillStyle = '#01040ca8'
    ctx.filter = 'blur(17px)'
    ctx.beginPath()
    ctx.ellipse(canvas.width/2,700-fitHeight*.055,fitWidth*.45,fitHeight*.12,0,0,2*Math.PI)
    ctx.fill()
    ctx.filter = 'none'
    ctx.beginPath()
    points.forEach(([px,py],index) => ctx[index ? 'lineTo':'moveTo'](dx+(px-x)*original.width*scale,dy+(py-y)*original.height*scale))
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(original,dx-x*original.width*scale,dy-y*original.height*scale,original.width*scale,original.height*scale)
    return await toBlob(canvas)
  } finally {
    original.close()
    plate.close()
  }
}

async function apply(database,state,path,data) {
  if (path === '/showroom') return state.showroom.length || state.cars.length ? {cars:state.showroom} : {cars:[]}
  if (path === '/admin') return {cars:state.cars,leads:state.leads}
  const assets = []
  let result
  if (path === '/cars') {
    result = newCar(crypto.randomUUID())
    state.cars.push(result)
  } else if (path === '/inquiries') {
    const car = state.showroom.find(item => item.id === data.car && item.status === 'published')
    if (!car) reject('This vehicle is no longer available for a viewing.',409)
    const name = clean(data.name,80), contact = clean(data.contact,150), message = clean(data.message,1400)
    if (!name || !/[\d@]/.test(contact)) reject('Enter your name and email or phone.')
    state.leads.unshift({id:crypto.randomUUID(),car:car.id,vehicle:[car.brand,car.model].join(' '),name,contact,message,created:new Date().toISOString(),handled:false})
    result = {ok:true}
  } else if (path.startsWith('/inquiries/')) {
    result = state.leads.find(lead => lead.id === path.split('/')[2])
    if (!result || typeof data.handled !== 'boolean') reject('Inquiry not found.',404)
    result.handled = data.handled
  } else {
    const [, ,id,action] = path.split('/')
    const car = state.cars.find(item => item.id === id)
    if (!car) reject('Vehicle not found.',404)
    if (action === 'details') {
      if (data.fieldsRev !== car.fieldsRev) reject('Details changed in another tab. Reload the page.',409)
      const values = Object.fromEntries(FIELDS.map(key => [key,clean(data[key] ?? '',{description:2500,vin:17}[key] || 65)]))
      values.year = number(values.year,1950,2100)
      values.mileage = number(values.mileage,0,3000000)
      values.price = number(values.price,1,30000000)
      Object.assign(car,values,{fieldsRev:car.fieldsRev+1})
    } else if (action === 'photo') {
      if (car.photos.length >= 12 || data.image.length > 13981016) reject('The limit is 12 photos, 10 MB each.')
      const id = storeBlob(assets,await normalizePhoto(data))
      car.photos.push(id)
      car.cover ??= id
    } else if (action === 'remove-photo') {
      if (!car.photos.includes(data.photo)) reject('Photo not found.')
      car.photos = car.photos.filter(photo => photo !== data.photo)
      if (car.cover === data.photo) car.cover = car.photos[0] ?? null
      if (car.scene.photo === data.photo) car.scene = {state:'empty'}
      if (car.approved?.photo === data.photo) car.approved = null
    } else if (action === 'scene') {
      if (!car.photos.includes(data.photo)) reject('Choose a photo for this vehicle.')
      const asset = storeBlob(assets,await candidate(data.photo,data.points))
      car.scene = {state:'review',asset,thumb:asset,photo:data.photo}
    } else if (action === 'approve') {
      if (car.scene.state !== 'review' || data.asset !== car.scene.asset) reject('The scene proposal changed. Reload the page.',409)
      car.approved = {asset:car.scene.asset,thumb:car.scene.thumb,photo:car.scene.photo}
      car.cover = car.scene.photo
      car.scene = {state:'empty'}
    } else if (action === 'original') {
      if (!car.photos.includes(data.photo)) reject('Choose a photo for this vehicle.')
      car.cover = data.photo
      car.approved = null
      car.scene = {state:'empty'}
    } else if (action === 'status') {
      if (data.publicationRev !== car.publicationRev) reject('The listing changed in another tab. Reload the page.',409)
      const live = state.showroom.find(item => item.id === car.id)
      if (data.action === 'publish') {
        if (REQ.some(key => car[key] == null || car[key] === '') || !car.photos.length)
          reject('Add the make, model, body style, year, price, mileage, fuel, transmission and a photo.')
        car.status = 'published'
        car.demo = false
        const updated = snapshot(car)
        state.showroom = live ? state.showroom.map(item => item.id===car.id ? updated : item) : [...state.showroom,updated]
      } else if (data.action === 'reserve' && live?.status === 'published') {
        car.status = 'reserved'
        live.status = 'reserved'
      } else if (['draft','sold'].includes(data.action)) {
        car.status = data.action
        state.showroom = state.showroom.filter(item => item.id !== car.id)
      } else reject('That status change is unavailable.')
    } else reject('Page not found.',404)
    if (['details','photo','remove-photo','approve','original','status'].includes(action)) car.publicationRev = (car.publicationRev ?? 0)+1
    result = car
  }
  await save(database,state,assets)
  await prepareMedia(database,state)
  return structuredClone(result)
}

export function request(path,data) {
  const work = async () => {
    const database = await db()
    const state = await get(database,'garage','state') ?? await initialState(database)
    await prepareMedia(database,state)
    return apply(database,state,path,data)
  }
  const run = serial.then(() => navigator.locks ? navigator.locks.request(DB_NAME,work) : work())
  serial = run.catch(() => {})
  return run
}
