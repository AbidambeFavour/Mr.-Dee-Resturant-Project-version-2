// Mock data for the LocalLynk application

export const businesses = [
  {
    id: 1,
    name: "Dee's Spa",
    category: "Beauty and Spa",
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800",
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    location: "Yaoundé, Bastos",
    verified: true,
    phone: "+237 678853198",
    email: "info@deesspa.com",
    hours: {
      monday: "8:00 AM - 12:00 AM",
      tuesday: "8:00 AM - 12:00 AM",
      wednesday: "8:00 AM - 12:00 AM",
      thursday: "8:00 AM - 12:00 AM",
      friday: "8:00 AM - 12:00 AM",
      saturday: "8:00 AM - 12:00 AM",
      sunday: "8:00 AM - 12:00 AM",
    }
  },
  {
    id: 2,
    name: "YellowMan Electric",
    category: "Auto Services",
    rating: 4.3,
    reviews: 102,
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800",
    description: "I really enjoyed my visit here. The staff were attentive and kind. The food was fresh and well prepared. The atmosphere was... more",
    location: "Yaoundé, Melen",
    verified: true,
    phone: "+237 678853198",
    email: "yellowmanelectric@gmail.com",
    hours: {
      monday: "8:00 AM - 12:00 AM",
      tuesday: "8:00 AM - 12:00 AM",
      wednesday: "8:00 AM - 12:00 AM",
      thursday: "8:00 AM - 12:00 AM",
      friday: "8:00 AM - 12:00 AM",
      saturday: "10:00 AM - 4:00 PM",
      sunday: "8:00 AM - 12:00 AM",
    },
    services: [
      "Circuit breaker installation",
      "Circuit breaker repair",
      "Electric inspection",
      "Electric panel installation",
      "Electric panel repair",
      "Wire installation",
      "Wire repair",
      "Outlet repair"
    ]
  },
  {
    id: 3,
    name: "Dee Solutions",
    category: "Cleaning",
    rating: 4.8,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    location: "Yaoundé, Tsinga",
    verified: true,
    phone: "+237 678853198",
    email: "info@deesolutions.cm"
  },
  {
    id: 4,
    name: "Tume Burger",
    category: "Restaurants",
    rating: 4.6,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    location: "African Location, Fast Food",
    verified: false,
    phone: "+237 678853198",
    email: "tumeburger@gmail.com"
  },
  {
    id: 5,
    name: "African Best",
    category: "Restaurants",
    rating: 4.7,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800",
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    location: "African Location",
    verified: true,
    phone: "+237 678853198",
    email: "info@africanbest.cm"
  },
  {
    id: 6,
    name: "StarBoy Eatery",
    category: "Restaurants",
    rating: 4.5,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800",
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    location: "West Block, Oyster Market",
    verified: true,
    phone: "+237 678853198",
    email: "info@starboyeatery.com",
    hours: {
      monday: "8:00 AM - 12:00 AM",
      tuesday: "8:00 AM - 12:00 AM",
      wednesday: "8:00 AM - 12:00 AM",
      thursday: "8:00 AM - 12:00 AM",
      friday: "8:00 AM - 12:00 AM",
      saturday: "8:00 AM - 12:00 AM",
      sunday: "8:00 AM - 12:00 AM",
    },
    amenities: ["Offers delivery services", "Offers take-out", "Takes reservation"]
  },
  {
    id: 7,
    name: "Achu Fish",
    category: "Restaurants",
    rating: 4.2,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800",
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    location: "Yaoundé, Mokolo Market",
    verified: true
  },
  {
    id: 8,
    name: "Dee's Burger",
    category: "Restaurants",
    rating: 4.9,
    reviews: 445,
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800",
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    location: "Douala, Bonanjo",
    verified: true
  },
  {
    id: 9,
    name: "Bigstore Restau",
    category: "Restaurants",
    rating: 4.3,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=800",
    description: "I really enjoyed my visit here. The staff were attentive and kind. The food was fresh and well prepared.",
    location: "Damas, Yaoundé",
    verified: true
  },
  {
    id: 10,
    name: "Chopstag Restaurant",
    category: "Restaurants",
    rating: 4.6,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
    description: "Good food, great service. Well, stay and have fun with family. This is a calm, sandy and above all very considerate.",
    location: "Yaoundé, Center",
    verified: true
  },
  {
    id: 11,
    name: "Alan Electric",
    category: "Auto Services",
    rating: 4.1,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800",
    description: "Modern and surrounding area",
    location: "Yaoundé, Bastos",
    verified: true
  }
];

export const recentActivities = [
  {
    id: 1,
    user: "Dee",
    action: "wrote a review",
    business: "Dee's Best Bites",
    rating: 5,
    time: "Five Minutes Ago",
    avatar: "https://i.pravatar.cc/150?img=1",
    images: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"
    ]
  },
  {
    id: 2,
    user: "Mr. Dee",
    action: "wrote a review",
    business: "Dee's Best Bites",
    rating: 4,
    time: "15 minutes ago",
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 3,
    user: "Tumi",
    action: "wrote a review",
    business: "Chopstag Restaurant",
    rating: 5,
    time: "1 hour ago",
    avatar: "https://i.pravatar.cc/150?img=33"
  },
  {
    id: 4,
    user: "Adna",
    action: "wrote a review",
    business: "StarBoy Eatery",
    rating: 5,
    time: "2 hours ago",
    avatar: "https://i.pravatar.cc/150?img=44"
  },
  {
    id: 5,
    user: "Dee",
    action: "uploaded two photos",
    business: "African Best",
    time: "3 hours ago",
    avatar: "https://i.pravatar.cc/150?img=5",
    images: [
      "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400",
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400"
    ]
  },
  {
    id: 6,
    user: "Mr. Dee",
    action: "wrote a review",
    business: "Tume Burger",
    rating: 4,
    time: "5 hours ago",
    avatar: "https://i.pravatar.cc/150?img=8"
  },
  {
    id: 7,
    user: "Adna",
    action: "wrote a review",
    business: "Dee's Spa",
    rating: 5,
    time: "1 day ago",
    avatar: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: 8,
    user: "Tofex",
    action: "uploaded two photos",
    business: "YellowMan Electric",
    time: "1 day ago",
    avatar: "https://i.pravatar.cc/150?img=31",
    images: [
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400",
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400"
    ]
  }
];

export const categories = [
  { name: "Restaurants", icon: "utensils" },
  { name: "Beauty and Spa", icon: "sparkles" },
  { name: "Shopping", icon: "shopping-bag" },
  { name: "Hotels", icon: "hotel" },
  { name: "Auto Repair", icon: "wrench" },
  { name: "Cleaning", icon: "spray-can" },
  { name: "Home Services", icon: "home" },
  { name: "Snack Bar", icon: "coffee" },
  { name: "Nightlife", icon: "moon" },
  { name: "Games", icon: "gamepad-2" },
  { name: "Night Club", icon: "music" },
  { name: "More...", icon: "more-horizontal" }
];

export const popularItems = [
  {
    id: 1,
    name: "Fries",
    rating: 4.3,
    likes: "124k",
    image: "https://images.unsplash.com/photo-1598679253544-2c97992403ea?w=400"
  },
  {
    id: 2,
    name: "Smoothie",
    rating: 3.8,
    likes: "98k",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400"
  },
  {
    id: 3,
    name: "Kpati",
    rating: 4.2,
    likes: "156k",
    image: "https://images.unsplash.com/photo-1596040033229-a0b55b2a6f50?w=400"
  }
];

export const reviews = [
  {
    id: 1,
    user: "Tombi",
    rating: 5,
    text: "The food was amazing! Best dinner experience we've had in a long time.",
    date: "Dec 26, 2025",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 2,
    user: "Hen Willoh",
    rating: 4,
    text: "Great service and memorable experience.",
    date: "Dec 25, 2025",
    avatar: "https://i.pravatar.cc/150?img=22"
  },
  {
    id: 3,
    user: "Brunno",
    rating: 5,
    text: "Good food! At reasonable price.",
    date: "Dec 24, 2025",
    avatar: "https://i.pravatar.cc/150?img=33"
  },
  {
    id: 4,
    user: "Peggy",
    rating: 5,
    text: "Friendly staff and cart quick service.",
    date: "Dec 23, 2025",
    avatar: "https://i.pravatar.cc/150?img=44"
  }
];

export const userProfile = {
  name: "Small Bimme",
  location: "Simbock",
  avatar: "https://i.pravatar.cc/150?img=47",
  badges: ["3 top-fan badges"],
  stats: {
    reviews: 447,
    photos: 189,
    friends: 52
  },
  reviewReactions: {
    useful: 447,
    funny: 100,
    cool: 200,
    compliments: 30
  },
  compliments: [
    { type: "Great smile", count: 5 },
    { type: "Great pics", count: 3 },
    { type: "Hot stuff", count: 7 },
    { type: "Good profile", count: 4 },
    { type: "Good looks", count: 6 },
    { type: "You're funny", count: 2 }
  ],
  reviewDistribution: {
    5: 310,
    4: 80,
    3: 40,
    2: 12,
    1: 5
  }
};

export const adminUsers = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@localynk.com",
    role: "Administrator",
    avatar: "https://i.pravatar.cc/150?img=33",
    status: "active"
  }
];

export const adminActivities = [
  {
    id: 1,
    type: "user_registered",
    title: "New User Registered",
    description: "John Doe created an account",
    time: "10 minutes ago",
    icon: "bell"
  },
  {
    id: 2,
    type: "review_added",
    title: "New Review Added",
    description: "5-star review for StarBoy Eatery",
    time: "1 hour ago",
    icon: "message-circle"
  }
];

export const menuItems = [
  {
    id: 1,
    name: "Honey Bakes",
    category: "Popular Dishes",
    price: 3500,
    rating: 4.8,
    reviews: 30,
    photos: 90,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400"
  },
  {
    id: 2,
    name: "Thick Burger",
    category: "Fast Food",
    price: 2500,
    rating: 4.6,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
  }
];

export const featuredLocations = [
  {
    id: 1,
    name: "Local Café",
    status: "Open Now",
    icon: "map-pin"
  },
  {
    id: 2,
    name: "Five Dining Restaurant",
    status: "Closes at 10:00 PM",
    icon: "utensils"
  }
];

export const projects = [
  {
    id: 1,
    title: "Optimize the heart of your home",
    description: "Find kitchen experts",
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400"
  },
  {
    id: 2,
    title: "Spruce up your curb appeal",
    description: "Find landscapers",
    category: "Landscaping",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400"
  },
  {
    id: 3,
    title: "Create a luxury bathroom",
    description: "Find bathroom pros",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400"
  }
];

export const serviceCategories = [
  "Contractors",
  "Electricians",
  "Flooring",
  "Handyman",
  "Home Cleaning",
  "Gutter repair",
  "Painters",
  "Plumbers",
  "Pest Control",
  "Movers"
];

export const guaranteeFeatures = [
  {
    title: "substandard",
    description: "You weren't satisfied with the work"
  },
  {
    title: "Damages",
    description: "You suffered any damages or loss at the hands of your guaranteed pro"
  },
  {
    title: "Added Costs",
    description: "You were charged fees outside the scope of your guaranteed quote"
  }
];

export default {
  businesses,
  recentActivities,
  categories,
  popularItems,
  reviews,
  userProfile,
  adminUsers,
  adminActivities,
  menuItems,
  featuredLocations,
  projects,
  serviceCategories,
  guaranteeFeatures
};
