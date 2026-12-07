# Kenya Tourism Educational Website (AngularJS)

A modern, interactive single-page website that teaches about tourism in Kenya.

## Stack

- **AngularJS 1.8.3** (via Google CDN)
- HTML5 + CSS3 (no gradients)
- Real wildlife images in WebP format

## Features

- Destination cards with Angular filters (Safari / Coast / Mountains)
- Interactive quiz (Angular controller)
- Hotel Assistant chatbot (area + budget aware, with approximate prices and locations)
- Mobile responsive navigation
- No emojis

## How to run

Open `index.html` in a browser (needs internet for AngularJS CDN), or:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Structure

```
kenya-tourism/
├── index.html      # AngularJS templates + structure
├── app.js          # Controllers (Main, Dest, Quiz, Chat)
├── styles.css
├── images/         # WebP photos
└── README.md
```

## Hotel Assistant

Click "Hotel Assistant" (bottom right). Examples:

- hotels in Maasai Mara
- budget Diani
- luxury Amboseli
- Nairobi airport hotel

Prices are approximate educational estimates only.
