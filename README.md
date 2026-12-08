# Cohab

**Roommate matching for SDSU students, built around the worlds you share.**

Most students find a roommate through a group-chat post or a stranger's spreadsheet. Cohab starts from what people actually have in common. You join cohorts, small communities like Trail Seekers or Kitchen Table, and the people you match with are ranked by the cohorts you both belong to. You can chat with a match before anyone signs a lease.

<p align="center">
  <img src="docs/cohorts.png" alt="Cohab cohorts screen with a floating island illustration" width="280">
  &nbsp;&nbsp;
  <img src="docs/discover.png" alt="Cohab Discover screen showing a roommate card with an 87% match" width="280">
</p>

## Features

- **Cohorts.** Browse and join themed communities, each with its own illustrated floating island: Sunrise Surfers, Trail Seekers, Studio After Dark, Kitchen Table, Co-op Club and Side B Society.
- **Discover.** Swipe through roommate cards showing a match score, year, major, lifestyle tags, budget range and the cohorts you share. Filter the deck by cohort.
- **Messages.** Liking someone opens a conversation, with suggested opening lines based on your shared cohorts.
- **Your solar system.** Your profile shows a home island built from every world you've joined, with those worlds orbiting around it. Drag to spin it and tap a world to bring it forward.
- **Responsive layout.** It works as a phone app, and on desktop it switches to a sidebar with conversations and chat side by side.

## Run it locally

Cohab is plain HTML, CSS and JavaScript, with no build step and no dependencies.

1. Clone the repo.
2. Open `index.html` in a browser.

Open `phone.html` to see the app inside a phone frame on a computer.

## Project structure

| File | What it does |
| --- | --- |
| `index.html` | App shell and screens |
| `app.js` | Cohort and profile data, joining, the Discover deck, messages and navigation |
| `worlds.js` | Island carousel, full-profile sheet and the Profile page |
| `solar.js` | The 3D "solar system" on your profile |
| `home.js`, `islands.js` | Cohort island rendering |
| `art1.js`–`art3.js`, `scenes.js`, `scenes2.js` | Illustrated scenery for each cohort |
| `motion.js` | Animation helpers |
| `style.css` | All styles |
| `phone.html` | Phone-frame preview for desktop |

## Status

This is a working prototype. Profiles and conversations are sample data, and your joins, likes and chats are saved in your browser's local storage. There's no backend or account system yet.

Cohab started as an earlier prototype called Bunkmate.

## Author

Curtis Wright, Business Administration at San Diego State University
