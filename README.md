# DailyMade

> Make something every day.

DailyMade is a creative growth platform for visual creatives — photographers, illustrators, designers, and motion artists. It delivers a daily prompt, tracks your streak, and facilitates structured anonymous peer critique.

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Framework  | React 18 + Vite                   |
| Routing    | React Router v6                   |
| Styling    | CSS Modules (per-component files) |
| Fonts      | Lora (serif) + DM Sans (Google)   |
| Deployment | Netlify                           |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (runs on http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Project Structure

```
dailymade/
│
├─ public/
│   ├─ index.html          # HTML entry point
│   ├─ favicon.ico         # App icon
│   ├─ manifest.json       # PWA manifest
│   └─ _redirects          # Netlify SPA routing
│
├─ src/
│   ├─ assets/
│   │   └─ index.css       # Global CSS variables, resets, shared styles
│   │
│   ├─ components/         # Reusable UI components (each with its own .css)
│   │   ├─ Navbar.jsx / .css
│   │   ├─ Footer.jsx / .css
│   │   ├─ Button.jsx
│   │   ├─ HeroSection.jsx / .css
│   │   ├─ HowItWorks.jsx / .css
│   │   ├─ FeaturesSection.jsx / .css
│   │   ├─ StyleQuiz.jsx / .css
│   │   ├─ Testimonials.jsx / .css
│   │   └─ CtaSection.jsx / .css
│   │
│   ├─ pages/              # Full page components
│   │   ├─ Home.jsx        # Landing page (assembles all sections)
│   │   ├─ Signup.jsx / .css
│   │   └─ Dashboard.jsx / .css
│   │
│   ├─ routes/
│   │   └─ index.jsx       # Centralised route definitions
│   │
│   ├─ context/
│   │   └─ AuthContext.jsx # Auth state (ready for backend wiring)
│   │
│   ├─ utils/
│   │   ├─ useScrollReveal.js  # Intersection Observer hook
│   │   └─ helpers.js          # Shared utility functions
│   │
│   ├─ App.jsx             # Root app component with BrowserRouter
│   └─ main.jsx            # React DOM entry point
│
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ netlify.toml
└─ README.md
```

---

## Pages & Routes

| Route        | Component          | Description                        |
|--------------|--------------------|------------------------------------|
| `/`          | `Home.jsx`         | Landing page with all sections     |
| `/signup`    | `Signup.jsx`       | Registration form (backend-ready)  |
| `/dashboard` | `Dashboard.jsx`    | Authenticated user home (shell)    |

---

## Adding the Backend

The project is structured to make backend integration straightforward.

### 1. API Proxy (development)
Uncomment the proxy block in `vite.config.js`:

```js
proxy: {
  '/api': {
    target: 'http://localhost:8000', // your backend URL
    changeOrigin: true,
  },
},
```

### 2. Authentication
`src/context/AuthContext.jsx` contains `login()`, `signup()`, and `logout()` stubs with `TODO` comments showing exactly where to add your API calls.

Wrap your app in `<AuthProvider>` inside `src/main.jsx`:

```jsx
import { AuthProvider } from './context/AuthContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
)
```

### 3. Key API endpoints to build

| Endpoint                    | Method | Description                        |
|-----------------------------|--------|------------------------------------|
| `/api/auth/signup`          | POST   | Register a new user                |
| `/api/auth/login`           | POST   | Login, returns JWT token           |
| `/api/prompts/today`        | GET    | Fetch today's prompt               |
| `/api/submissions`          | POST   | Upload a submission                |
| `/api/submissions?userId=me`| GET    | Fetch user's past submissions      |
| `/api/users/me/streak`      | GET    | Fetch current streak count         |
| `/api/feedback`             | POST   | Submit peer critique               |
| `/api/users/me/style`       | GET    | Fetch user's style profile tags    |

### 4. Protected routes
Add a `PrivateRoute` wrapper component that checks `useAuth().user` before rendering the Dashboard:

```jsx
// src/components/PrivateRoute.jsx
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/signup" replace />
}
```

Then wrap the dashboard route in `src/routes/index.jsx`:

```jsx
<Route path="/dashboard" element={
  <PrivateRoute><Dashboard /></PrivateRoute>
} />
```

---

## Deployment (Netlify)

1. Push the repo to GitHub.
2. Connect the repo in the Netlify dashboard.
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. The `netlify.toml` and `public/_redirects` handle SPA routing automatically.

---

## Design Tokens

All colours and spacing are defined as CSS variables in `src/assets/index.css`:

```css
--cream      #F7F2EA   /* page background        */
--warm-white #FDF9F3   /* card backgrounds        */
--clay       #C4694A   /* primary brand / CTA     */
--clay-dark  #9A4D33   /* hover states            */
--ink        #2A2118   /* body text               */
--ink-soft   #7A6A58   /* secondary / muted text  */
--sand       #E8D9C0   /* section backgrounds     */
--moss       #5A7A52   /* accent (green)          */
--gold       #C9962A   /* accent (gold)           */
```
