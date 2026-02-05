# LocalLynk - Local Business Directory Platform

A complete React.js application for connecting users with local businesses in Cameroon.

## Features

- 🏠 Home page with hero slider, recent activities, categories
- 🔐 Authentication (Login/Signup) with social login options
- 🏢 Business listings and detailed profiles
- ⭐ Reviews and ratings system
- 👤 User profiles with stats and activity
- 🎯 Category browsing (Restaurants, Spa, Auto Services, etc.)
- 📝 Review writing interface
- 🔧 Business owner dashboard
- 👨‍💼 Admin dashboard
- 📊 Projects and services management
- ✅ LocalLynk Guarantee page

## Tech Stack

- React 18+ with Hooks
- React Router DOM v6
- Tailwind CSS
- Lucide React for icons
- Recharts for data visualization

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   └── Shared/
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Modal.jsx
│       └── BusinessCard.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── SignUpPage.jsx
│   ├── BusinessDetailPage.jsx
│   ├── CategoryPage.jsx
│   ├── UserProfilePage.jsx
│   ├── ReviewWritingPage.jsx
│   ├── AdminDashboard.jsx
│   ├── BusinessOwnerDashboard.jsx
│   ├── ProjectsPage.jsx
│   └── GuaranteePage.jsx
├── data/
│   └── mockData.js
├── App.jsx
└── main.jsx
```

## Pages

- **/** - Home page with hero, activities, categories
- **/login** - User login
- **/signup** - User registration
- **/business/:id** - Business detail page
- **/category/:categoryName** - Category listings
- **/restaurants** - Restaurant listings
- **/spa** - Beauty & Spa listings
- **/cleaning** - Cleaning services listings
- **/auto-services** - Auto/Electrician services
- **/profile** - User profile
- **/profile/:userId/reviews** - User reviews
- **/profile/:userId/photos** - User photos
- **/profile/:userId/friends** - User friends
- **/business/:id/review** - Write a review
- **/admin** - Admin dashboard
- **/business-owner** - Business owner dashboard
- **/projects** - Projects page
- **/guarantee** - LocalLynk guarantee

## Color Scheme

- Primary: #16a085 (Teal green)
- Secondary: #3b5998 (Blue)
- Accent Orange: #FF6B35
- Pink background: #FFF0F3
- Gray shades for text and borders

## Notes

All navigation is fully functional with React Router DOM v6. Mock data is provided for demonstrations. All interactive elements have onClick handlers with console.log for debugging.

