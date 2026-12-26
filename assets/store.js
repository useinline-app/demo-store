// The cart is only kept in this browser.
const KEY = 'demo-store-cart'
const read = () => {
  try {
    const items = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(items) ? items : []
  } catch {
    return []
  }
}
const all = (what) => document.querySelectorAll(what)

function show() {
  const items = read()
  for (const el of all('[data-count]')) el.textContent = items.length
  for (const list of all('[data-cart]')) {
    list.replaceChildren(...items.map((name) => Object.assign(document.createElement('li'), { textContent: name })))
  }
  for (const el of all('[data-empty]')) el.hidden = items.length > 0
  for (const el of all('[data-clear]')) el.hidden = items.length === 0
}

function save(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // Storage is blocked, so the cart stays as it was.
  }
  show()
}

for (const button of all('[data-add]')) {
  button.addEventListener('click', () => {
    save([...read(), button.dataset.add])
    document.querySelector('[data-status]').textContent = 'Added to your cart.'
  })
}
for (const button of all('[data-clear]')) button.addEventListener('click', () => save([]))
for (const el of all('[data-now]')) el.textContent = new Date().toLocaleTimeString()
show()
