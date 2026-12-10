# Master Duel Pack Simulator

A frontend project for a **Yu-Gi-Oh! Master Duel** pack simulator inspired by the *Master Saga* series created by Wheel Spinner Dzeef.

This application is designed to simulate pack openings and progression mechanics similar to those featured in the series.

## Features

* Simulated Master Duel pack openings
* Frontend interface for pack generation and progression
* Display of the Opened Secret Packs of a SR or UR Card
* Creating Campaigns for different formats and multiple Card Collections
* Inviting Friends to your campaigns, for shared Banned List (currently worked on)
* Collection management per campaign: search, add and remove cards
* Export of a collection as `.ydk` file (importable in deck builders)
* History of all pack openings of a campaign
* Card details on hover (rarity, type, ATK/DEF, description, ...)

## Tech Stack

| Area | Used |
|---|---|
| UI | [React 19](https://react.dev) with the React Compiler |
| Build / Dev server | [Vite](https://vite.dev) |
| Routing | [React Router](https://reactrouter.com) |
| Styling | [Bootstrap 5](https://getbootstrap.com) + own CSS in `src/assets/css` |
| HTTP | [axios](https://axios-http.com) |
| Client state | Cookies via [js-cookie](https://github.com/js-cookie/js-cookie) |
| Deployment | GitHub Pages via [gh-pages](https://github.com/tschaub/gh-pages) |

## Getting Started

### Requirements

* Node.js **24.14.0** (see `.nvmrc`; with nvm just run `nvm use`)
* A running instance of the backend (see [Backend Availability](#backend-availability))

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Configuration

The app is configured with Vite environment files in the project root:

| File | Used by |
|---|---|
| `.env.development` | `npm run dev` |
| `.env.production` | `npm run build` |

| Variable | Description | Example |
|---|---|---|
| `VITE_BACKEND_URL` | Base URL of the backend API | `http://127.0.0.1:8000` |
| `VITE_BASE` | Base path the app is served from. Empty for the root, e.g. `/fe-drained-md` for GitHub Pages. Used for the router, the Vite `base` option and all icon paths. | `""` |

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Publish the content of `dist/` to the `gh-pages` branch |

### Deployment

```bash
npm run build
npm run deploy
```

Make sure `VITE_BASE` in `.env.production` matches the path the app is served from.

## How the App Works

1. **Login** (`/`): The user logs in. The backend returns a session token, which is stored in a cookie.
2. **Campaigns** (`/campaigns`): The user picks a campaign, accepts invites or creates a new campaign (name, type, invited friends). The selected campaign id and type are stored in cookies.
3. **Collection** (`/collection`): Shows the cards owned in the selected campaign. Cards can be searched, added from the full card database, removed and exported as `.ydk`.
4. **Pack Selector** (`/packselector`): The user puts Secret Packs into a basket and chooses how many of each to open.
5. **Pack Simulator** (`/simulator`): The packs are opened by the backend and their cards are shown face down. Cards are flipped one by one or the whole pack at once. Every **SR** or **UR** card unlocks the Secret Packs it belongs to, which can then be opened right away.
6. **History** (`/history`): Shows all past openings of the campaign, newest first.

Every page except login, credits and history is protected: `ProtectedRoute` checks the session token against the backend and sends the user back to the login page if it is invalid.

### Campaign Types

| Type | Value | Behaviour in the pack simulator |
|---|---|---|
| Normal | `normal` | Opening an unlocked Secret Pack gives 10 packs. Afterwards no further Secret Packs can be chosen. |
| XL | `extra_long` | Opening an unlocked Secret Pack gives 5 packs. Unlocked Secret Packs are kept, so several Secret Packs can be opened in a row. |

## Project Structure

```
src/
├── main.jsx                  # Entry point, mounts <App />
├── App.jsx                   # Router + global overlay
└── assets/
    ├── components/
    │   ├── axios/            # Shared axios instance (backend URL)
    │   ├── router/           # PageRouter: all routes, lazy-loaded pages
    │   ├── services/         # Backend calls, cookie storage, ProtectedRoute
    │   ├── pages/            # One folder per page (login, campaign, collection, packsim, history, credits, ...)
    │   ├── page_blocks/      # Reusable UI parts
    │   │   ├── basket/       #   Basket of the pack selector
    │   │   ├── campaign/     #   Campaign tiles, create/edit dialogs, invites
    │   │   ├── cards/        #   YGOCard, HiddenCard (pack sim), MDMasterPack (pack tile)
    │   │   ├── collection/   #   Generic grid container
    │   │   ├── friendsList/  #   Friend list sidebar
    │   │   ├── header/ footer/
    │   │   ├── icons/        #   Icon components (images from public/icons and inline SVGs)
    │   │   ├── usability/    #   SearchBar
    │   │   └── wrapper/      #   List containers
    │   ├── overlay/          # Global overlay: card preview on hover, status popup
    │   └── loading_blocks/   # Loading page and spinner
    ├── enums/                # Page paths, cookie names, campaign types
    └── css/                  # Stylesheets, grouped by feature
public/
└── icons/                    # Images used by the icon components
```

Every component and service function has a JSDoc comment explaining what it does, its props/parameters and which backend endpoint it calls.

## Backend API

All requests go to `VITE_BACKEND_URL`. Unless stated otherwise they are `POST` requests with a JSON body containing the `session` token; collection and pack requests also send the selected `campaign_id`.

| Area | Endpoint | Purpose |
|---|---|---|
| Auth | `/login/` | Log in with username and password, returns the session token |
| | `/logout/` | End the session |
| | `/token/` | Check if the session token is valid |
| Campaigns | `/campaign/create` | Create a campaign (`campaign_name`, `type`) |
| | `/campaign/get` | List the user's campaigns |
| | `/campaign/rename` | Rename a campaign |
| | `/campaign/delete` | Delete a campaign |
| | `/campaign/invite` | Invite users to a campaign |
| | `/campaign/get/invites` | List open invites |
| | `/campaign/accept` | Accept an invite |
| | `/campaign/history` | Pack opening history of a campaign |
| Friends | `/friend/get` | List friends |
| | `/friend/add` | Add a friend |
| | `/friend/remove` | Remove a friend |
| Collection | `/collection/` | Get the collection of a campaign |
| | `/addcard/` | Add one copy of a card |
| | `/removecards/` | Remove copies of several cards (batched) |
| | `/collection/export/ydk` | Export the collection as YDK |
| | `GET /allcards` | All cards of the card database |
| Packs | `GET /secretpacks/` | All Secret Packs |
| | `/openpacks/` | Open packs, returns the cards and the unlockable Secret Packs |

## Backend Availability

The backend services used by this project are currently **not publicly available**.

Because of this, cloning the repository alone will not provide a fully functional experience at this time.

## Credits

All icons and images from external sources are listed on the in-app credits page (`/credits`, `src/assets/components/pages/credits/CreditsPage.jsx`).

## Disclaimer

This project is a fan-made simulator and is not affiliated with or endorsed by Konami or Yu-Gi-Oh! Master Duel.

Special inspiration credit goes to Wheel Spinner Dzeef and the *Master Saga* series.
