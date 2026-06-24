const header = document.querySelector(".header")
const nav = document.createElement("nav")
const home = document.createElement("a")
home.textContent = "home"
const shop = document.createElement("a")
shop.textContent = "shop"
const about = document.createElement("a")
about.textContent = "about"
const contact = document.createElement("a")
contact.textContent = "contact"
const icons = document.createElement("div")
icons.className = "icons"
const user = document.createElement("a")
user.textContent ="user"
const search = document.createElement("a")
search.textContent ="search"
const heart = document.createElement("a")
heart.textContent ="heart"
const cart = document.createElement("a")
cart.textContent ="cart"
const logo = document.createElement("div")
const furniro = document.createElement("a")
furniro.textContent ="Furniro"
header.append(logo, nav, icons)
nav.append(home, shop, about, contact)
icons.append(user, search, heart, cart)
logo.append(furniro)