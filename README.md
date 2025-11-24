# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

![Desktop View Solution](./public/desktop_soln_screenshot.jpeg)
![Mobile View Solution](./public/mobile_soln_screenshot.jpeg)

### Links

- Live Site URL: [Ecommerce Product Page](https://ecommerce-sneakers-frontend-masters.netlify.app/)

## My process

### Built with

- HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Tailwind CSS


### What I learned


```html
<div class="mix-blend-color">element...</div>
```

```jsx
<div class={`${showCart ? "block opacity-100 " : "hidden opacity-0 "} starting:opacity-0`}>fade in and out element...</div>
```

Adding a window event listener within useEffect callback fn, with a cleanup function.

```js
useEffect(() => {
      const unShowCart = () => setShowCart(false)

      window.addEventListener("click",unShowCart)

      return () => window.removeEventListener("click", unShowCart)
  },  [setShowCart])    
```

### Useful resources

- [mdn docs](https://developer.mozilla.org/en-US/docs/Web) - goto  
