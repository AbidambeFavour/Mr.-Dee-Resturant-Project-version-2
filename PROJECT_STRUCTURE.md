# LocalLynk - Complete Project Structure

## File Organization

```
localynk-app/
├── package.json                          # Dependencies and scripts
├── vite.config.js                        # Vite configuration
├── tailwind.config.js                    # Tailwind CSS configuration
├── postcss.config.js                     # PostCSS configuration
├── index.html                            # HTML entry point
├── README.md                             # Project documentation
│
├── src/
│   ├── main.jsx                          # React entry point
│   ├── App.jsx                           # Main app with routing
│   ├── index.css                         # Global styles + Tailwind imports
│   │
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Navbar.jsx               # Top navigation bar
│   │   │   └── Footer.jsx               # Footer component
│   │   │
│   │   └── Shared/
│   │       ├── Button.jsx               # Reusable button component
│   │       ├── Card.jsx                 # Card container component
│   │       ├── Modal.jsx                # Modal dialog component
│   │       └── BusinessCard.jsx         # Business listing card
│   │
│   ├── pages/
│   │   ├── HomePage.jsx                 # Landing page
│   │   └── AllPages.jsx                 # All other pages:
│   │       ├── LoginPage                # - Login page
│   │       ├── SignUpPage               # - Registration page
│   │       ├── BusinessDetailPage       # - Business profile
│   │       ├── CategoryPage             # - Category listings
│   │       ├── UserProfilePage          # - User profile with tabs
│   │       ├── ReviewWritingPage        # - Write review
│   │       ├── AdminDashboard           # - Admin panel
│   │       ├── BusinessOwnerDashboard   # - Business owner panel
│   │       ├── ProjectsPage             # - Projects/services
│   │       └── GuaranteePage            # - Guarantee info
│   │
│   └── data/
│       └── mockData.js                  # Mock data for all pages
```

## Component Details

### Layout Components
- **Navbar**: Responsive navigation with search, auth buttons, mobile menu
- **Footer**: Multi-column footer with links and copyright

### Shared Components
- **Button**: 7 variants (primary, secondary, outline, danger, success, ghost, dark)
- **Card**: Reusable card container with hover effects
- **Modal**: Dialog component with backdrop and animations
- **BusinessCard**: Displays business info in grid or list layout

### Pages

#### HomePage
- Hero slider with 3 images
- Recent activities feed
- Category grid (12 categories)
- Popular items section
- Featured locations
- Customer reviews

#### LoginPage & SignUpPage
- Background image with overlay
- Social login buttons (Google, Email, Apple)
- Email/password form
- Terms and conditions acceptance

#### BusinessDetailPage
- Hero section with business info
- Action buttons (review, photos, share, order)
- Verification badge
- Photos gallery
- Services offered
- Location and hours
- Sidebar with contact info

#### CategoryPage
- Filter and sort options
- Business listings (list layout)
- Pagination
- Works for: restaurants, spa, cleaning, auto-services

#### UserProfilePage
- Left sidebar with profile info and navigation
- 4 tabs: Overview, Reviews, Photos, Friends
- Impact statistics
- Compliments
- Review distribution chart
- Grid layouts for photos and friends

#### ReviewWritingPage
- Star rating selector
- Review text area with aspects
- Photo upload area
- Recent reviews sidebar

#### AdminDashboard
- Sidebar navigation
- Admin profile header
- Recent activities feed
- Admin action buttons (delete, suspend, approve, monitor)

#### BusinessOwnerDashboard
- Tab navigation (7 tabs)
- Images management
- Operation hours
- Services offered
- Contact information
- Customer feedback
- Favorites
- Verification section

#### ProjectsPage
- Service category filters
- Active projects grid
- Project ideas/suggestions
- Image-based project cards

#### GuaranteePage
- Hero banner
- Coverage features
- Call-to-action sections
- Popular services
- FAQ section

## Routing Structure

All routes in App.jsx:
- `/` - HomePage
- `/login` - LoginPage
- `/signup` - SignUpPage
- `/business/:id` - BusinessDetailPage
- `/business/:id/review` - ReviewWritingPage
- `/category/:categoryName` - CategoryPage
- `/restaurants` - CategoryPage (restaurants)
- `/spa` - CategoryPage (spa)
- `/cleaning` - CategoryPage (cleaning)
- `/auto-services` - CategoryPage (auto services)
- `/home-services` - CategoryPage (home services)
- `/profile` - UserProfilePage (current user)
- `/profile/:userId` - UserProfilePage (specific user)
- `/profile/:userId/reviews` - UserProfilePage (reviews tab)
- `/profile/:userId/photos` - UserProfilePage (photos tab)
- `/profile/:userId/friends` - UserProfilePage (friends tab)
- `/admin` - AdminDashboard
- `/business-owner` - BusinessOwnerDashboard
- `/projects` - ProjectsPage
- `/guarantee` - GuaranteePage
- `/search` - CategoryPage (search results)
- `*` - 404 Not Found

## Mock Data Structure

Located in `src/data/mockData.js`:
- `businesses` - 11 businesses with full details
- `recentActivities` - 8 user activities
- `categories` - 12 service categories
- `popularItems` - 3 popular food items
- `reviews` - 4 customer reviews
- `userProfile` - User profile with stats
- `adminUsers` - Admin user data
- `adminActivities` - Admin activity feed
- `menuItems` - 2 menu items
- `featuredLocations` - 2 featured locations
- `projects` - 4 project suggestions
- `serviceCategories` - 10 service types
- `guaranteeFeatures` - 3 guarantee features

## Styling

### Tailwind Configuration
- Custom colors (primary, secondary, accent, pink, gray shades)
- Custom box shadows (card, card-hover, button)
- Custom font family
- Extended theme with brand colors

### Color Palette
- **Primary Green**: #16a085
- **Primary Dark**: #0d7a66
- **Primary Light**: #1abc9c
- **Pink Background**: #FFF0F3
- **Accent Orange**: #FF6B35
- **Accent Yellow**: #FFA500
- **Accent Red**: #E74C3C
- **Accent Green**: #27AE60

## Key Features

1. **Fully Functional Routing**: All navigation works with React Router v6
2. **Responsive Design**: Mobile-first approach with Tailwind CSS
3. **Interactive Components**: Hover states, transitions, animations
4. **Realistic Mock Data**: 50+ data entries for demo purposes
5. **Console Logging**: All interactions log to console for debugging
6. **Pixel-Perfect Designs**: Matches uploaded screenshots
7. **No External API Calls**: Everything works offline
8. **Production Ready**: Optimized build configuration

## Installation & Running

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Fast initial load with Vite
- Code splitting by route
- Optimized images from Unsplash
- Minimal bundle size
- Smooth animations with CSS transitions

