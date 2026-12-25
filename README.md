# Amudhu Foods — Customer Website

Customer-facing website for **Amudhu Foods**, a product of **Amudhu Ventures LLP**, based in Singaperumal Koil, Tamil Nadu.

Live: **https://littleadam.github.io/amudhu-foods/**

## Positioning

The site is built around the real competitor: **the daily burden of cooking** at companies, homes, PGs, hostels and bachelor rooms — time-consuming, tiring, boring, unhealthy and bad-tasting routine cooking — rather than other restaurants.

The differentiator: **home-style food supervised by our mother with 50+ years of cooking experience**, 100% pure veg, affordable, delivered to doorstep.

- ₹99 breakfast combo (10 items), available **throughout the day**
- Morning batch cooking + safe hot-packing; **dosa and poori cooked fresh to order**
- Lunch and dinner on a need basis
- For companies, homes/families, PGs/hostels, college students and workers
- Service areas: Singaperumal Koil, MCity, MM Nagar, Oragadam and nearby

This replaces the earlier internal plan sites (`amudhu-foods-plan` and `amudhu-foods-team-hub`), which were combined into this single customer view and removed from GitHub.

## ⚠️ Before launch

Edit `CONFIG` at the top of `script.js` with your real phone/WhatsApp number and email:

```js
const CONFIG = {
  whatsappNumber: "919000000000",  // digits only with country code
  phoneDisplay: "+91 90000 00000",
  email: "hello@amudhufoods.example",
  whatsappIntro: "..."
};
```

Until changed, the WhatsApp and order buttons show a reminder instead of messaging a wrong number. Also add your FSSAI number once your licence is granted (at the kitchen and on invoices/labels).

Lunch and dinner prices are intentionally not fixed on the site — customers are asked for today's menu and rates.

## Files

`index.html`, `styles.css`, `script.js`, `favicon.svg` — plain static files, no build step.

## Local preview & deploy

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. To update the live site: `git add -A && git commit -m "Update" && git push` (GitHub Pages deploys from `main / (root)`).
