<p align="center">
  <img src="/assets/images/logo.jpg" alt="logo" width="300"/>
</p>

<h1 align="center">🦖 Google Dinosaur Game Clone</h1>

<p align="center">
  A nostalgic Chrome Dino clone built with HTML, CSS, and JavaScript — ready for Vercel deployment.
</p>

## Project Structure

```
Dinosaur-Game/
├── index.html          # Entry point
├── vercel.json         # Vercel deployment config
├── package.json        # Project metadata
├── css/
│   └── main.css        # Styles
├── js/
│   ├── main.js         # App bootstrap
│   ├── config.js       # Game constants
│   ├── audio.js        # Sound & music
│   ├── intro.js        # Start screen
│   └── game.js         # Core game logic
├── assets/
│   ├── audio/          # Sound effects & music
│   └── images/         # Sprites & logo
└── archive/            # Legacy zip backup
```

## Local Development

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

Or open `index.html` directly — use a local server for ES modules to load correctly.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects the static site — no build command needed
4. Deploy

Or from the CLI:

```bash
npx vercel
```

## How to Play

- Click **Start Game** on the intro screen
- Press **Space** or **Arrow Up** to jump
- Avoid the cacti and beat your high score

## Features

- Jump over obstacles (cacti)
- Day/night theme shifts as score increases
- Real-time score counter
- Background music toggle
- Game over & restart

## Author

**Muhammad Ali**  
[GitHub Profile](https://github.com/WrittenByAli)
