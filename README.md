# Sanad — dental clinic landing page with a booking form

![Sanad at work: the Arabic hero, the services, and the booking form validated and turned into a WhatsApp message](docs/preview.gif)

A responsive Arabic (RTL) landing page for a dental clinic, with an appointment form that validates the input and hands the booking off to WhatsApp as a ready-made message.

**Live demo:** https://sabernasser-stack.github.io/sanad-clinic/

**This is a self-built demo.** Sanad is not a real clinic and this is not client work: the phone numbers, the address and the prices are placeholders.

## What it demonstrates

- Arabic RTL layout built from scratch: no framework, no build step, no jQuery.
- Responsive from 360px phones up to desktop, with a real mobile menu.
- A booking form with inline validation (Egyptian mobile number pattern, required fields, no past dates) and accessible error messages.
- A WhatsApp handoff: the form composes the order text and opens `wa.me` with it pre-filled.
- Design tokens in CSS custom properties, so the whole palette changes in one place.
- Scroll reveal with `IntersectionObserver`, disabled automatically for `prefers-reduced-motion`.

## Tech

Plain HTML, CSS and JavaScript. Google Fonts (Cairo) is the only external request.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

To point the form at a real number, change `CLINIC_WHATSAPP` at the top of `js/app.js`.

## Structure

```
index.html
css/styles.css
js/app.js
```

## Author

**Eng Saber** — front-end developer and UI designer.

- Mostaql: https://mostaql.com/u/sabernasser
- Fiverr: https://www.fiverr.com/saber_nasser
- Freelancer: https://www.freelancer.com/u/sabernasser
- LinkedIn: https://www.linkedin.com/in/saber-nasser-b3685740b
