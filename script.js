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
const user = document.createElement("i")
user.className = "fa-regular fa-user"
const search = document.createElement("i")
search.className = "fa-solid fa-magnifying-glass"
const heart = document.createElement("i")
heart.className = "fa-regular fa-heart"
const cart = document.createElement("i")
cart.className = "fa-solid fa-cart-shopping"
const logo = document.createElement("div")
const furniro = document.createElement("a")
furniro.textContent ="Furniro"
header.append(logo, nav, icons)
nav.append(home, shop, about, contact)
icons.append(user, search, heart, cart)
logo.append(furniro)