## SocialFeed

Simple React app that mimics a social feed with sign in/sign up, an auth modal, post editor, and like/unlike.

### Features
- **Pages**: Feed, Sign In, Sign Up
- **Auth**: Auth modal appears for restricted actions; signup adds a new in‑memory user
- **Posts**: Create posts, like/unlike
- **UI**: Responsive CSS, minimal deps (React + react-icons)

### Quick start
```bash
cd social_feed
npm install
npm start
```

Build:
```bash
npm run build
```

### Test accounts
```text
demo@example.com / password123
test@user.com    / testpass
```

Signing up creates a new account in-memory for the current session.

### Tech
- React 19, Create React App, react-icons
- Styling with `src/App.css`

### Structure
```
src/
├─ App.js
├─ App.css
├─ index.js
└─ assets/
```


