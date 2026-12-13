# 🛒 Target Tranzaksiya

A real-time product manager built with **React** and **Firebase Firestore**. Add products with a title, price and image URL; the list updates instantly for everyone, and items can be deleted with one click.

🔗 **Live demo:** [target-tranzaksiya.vercel.app](https://target-tranzaksiya.vercel.app)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/Firebase_Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

## ✨ Features

- ➕ **Add products** — title, price and image URL through a validated form
- ⚡ **Real-time updates** — data is synced live with Firestore `onSnapshot`
- 🗑️ **Delete products** — remove any item instantly
- 🔔 **Toast notifications** — success and error messages with `react-toastify`

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI and state management (`useState`, `useEffect`) |
| Firebase Firestore | Cloud database with real-time listeners |
| React Toastify | User notifications |
| Vite | Development server and build tool |
| ESLint | Code quality |

## 🚀 Getting Started

```bash
git clone https://github.com/DevShohruhmirzo/target-tranzaksiya.git
cd target-tranzaksiya
npm install
npm run dev
```

Firebase settings live in `src/firebase/Config.js` — replace them with your own Firebase project config to use your own database.

## 📁 Project Structure

```
src/
├── firebase/
│   └── Config.js   # Firebase initialization
├── App.jsx         # Form, list and Firestore logic
├── App.css
├── index.css
└── main.jsx
```

## 👤 Author

**Shohruhmirzo Nomonjonov** — [GitHub](https://github.com/DevShohruhmirzo) · [Telegram](https://t.me/Shohruhmirzo03)
