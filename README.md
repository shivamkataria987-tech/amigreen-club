# Amigreen Club

Website for **Amigreen Club** — For Animals, Nature & Society. A static multi-page site covering the club's mission, events, gallery, team, donations, and collaborations.

## Pages

- `index.html` — Home page
- `about.html` — About the club
- `events.html` — Events listing
- `gallery.html` — Photo and video gallery
- `collaboration.html` — Partner organizations
- `donation.html` — Donation info
- `contact.html` — Contact form
- `login.html` / `signup.html` — User authentication
- `dashboard.html` / `notifications.html` — User account pages

## Structure

- `css/` — Stylesheets (`style.css`)
- `js/` — Scripts (`main.js`)
- `home/`, `Navbar/`, `Footer/`, `Call to Action/`, `Founder Vision/` — Reusable home-page and layout sections
- `events/` — Assets for individual events
- `gallery/` — Images and videos
- `collaboration/` — Assets for partner organizations
- `team/` — Core team and leadership board content
- `certificates/` — Event and joining certificates
- `forms/` — Feedback and join form links
- `user_system/` — User authentication assets

## Running locally

This is a static site with no build step. Open `index.html` directly in a browser, or serve the folder with a simple local server, e.g.:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
