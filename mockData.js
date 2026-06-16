// Mock data for the Trip Planner app

export const destinations = [
  {
    id: 1,
    name: 'Paris',
    country: 'France',
    description: 'The City of Light - Experience romance, art, and culture',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 1250,
    price: 1500,
    duration: 5,
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame'],
    attractions: [
      { id: 1, name: 'Eiffel Tower', description: 'Iconic iron lattice tower', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=200&fit=crop', price: 50, difficulty: 'Easy' },
      { id: 2, name: 'Louvre Museum', description: 'World famous art museum', image: 'https://images.unsplash.com/photo-1499856871957-5b8620a42033?w=300&h=200&fit=crop', price: 45, difficulty: 'Easy' },
      { id: 3, name: 'Notre-Dame', description: 'Historic cathedral', image: 'https://images.unsplash.com/photo-1500856785861-cfb42a713400?w=300&h=200&fit=crop', price: 35, difficulty: 'Easy' }
    ],
    accommodations: [
      { id: 1, name: 'Luxury Hotel Paris', type: 'Hotel', location: 'Central Paris', rating: 4.9, pricePerNight: 250, amenities: ['WiFi', 'Spa', 'Restaurant'], image: 'https://images.unsplash.com/photo-1631049307038-da0ec9d70304?w=300&h=200&fit=crop' },
      { id: 2, name: 'Cozy Apartment', type: 'Apartment', location: 'Montmartre', rating: 4.7, pricePerNight: 120, amenities: ['Kitchen', 'WiFi', 'Balcony'], image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=200&fit=crop' }
    ],
    reviews: [
      { id: 1, name: 'Alice', date: '2024-01-15', rating: 5, comment: 'Amazing trip! Highly recommend!' },
      { id: 2, name: 'Bob', date: '2024-01-10', rating: 4, comment: 'Great experience, a bit crowded' }
    ]
  },
  {
    id: 2,
    name: 'Tokyo',
    country: 'Japan',
    description: 'Modern meets Traditional - Experience Japanese culture and innovation',
    image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 980,
    price: 1800,
    duration: 6,
    highlights: ['Senso-ji Temple', 'Shibuya Crossing', 'Mount Fuji'],
    attractions: [
      { id: 1, name: 'Senso-ji Temple', description: 'Ancient Buddhist temple', image: 'https://images.unsplash.com/photo-1528164344705-47542687c6f1?w=300&h=200&fit=crop', price: 0, difficulty: 'Easy' },
      { id: 2, name: 'Shibuya Crossing', description: 'World famous pedestrian crossing', image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=300&h=200&fit=crop', price: 0, difficulty: 'Easy' }
    ],
    accommodations: [
      { id: 1, name: 'Shibuya Hotel', type: 'Hotel', location: 'Shibuya', rating: 4.8, pricePerNight: 200, amenities: ['WiFi', 'Breakfast', 'Gym'], image: 'https://images.unsplash.com/photo-1631049307038-da0ec9d70304?w=300&h=200&fit=crop' }
    ],
    reviews: [
      { id: 1, name: 'Charlie', date: '2024-01-20', rating: 5, comment: 'Incredible experience!' }
    ]
  },
  {
    id: 3,
    name: 'New York',
    country: 'USA',
    description: 'The City That Never Sleeps - Experience urban energy and diversity',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 1500,
    price: 2000,
    duration: 4,
    highlights: ['Statue of Liberty', 'Times Square', 'Central Park'],
    attractions: [
      { id: 1, name: 'Statue of Liberty', description: 'Iconic American symbol', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=200&fit=crop', price: 30, difficulty: 'Medium' },
      { id: 2, name: 'Central Park', description: 'Urban oasis in Manhattan', image: 'https://images.unsplash.com/photo-1551632786-de41ec16a86e?w=300&h=200&fit=crop', price: 0, difficulty: 'Easy' }
    ],
    accommodations: [
      { id: 1, name: 'Manhattan Plaza', type: 'Hotel', location: 'Manhattan', rating: 4.7, pricePerNight: 300, amenities: ['WiFi', 'Concierge', 'Room Service'], image: 'https://images.unsplash.com/photo-1631049307038-da0ec9d70304?w=300&h=200&fit=crop' }
    ],
    reviews: []
  }
];

export const upcomingTrips = [
  {
    id: 1,
    destination: 'Paris',
    image: 'https://via.placeholder.com/400x300?text=Paris',
    price: 1500,
    duration: 5,
    rating: 4.8,
    description: 'Experience the beauty and romance of Paris',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise']
  },
  {
    id: 2,
    destination: 'Tokyo',
    image: 'https://via.placeholder.com/400x300?text=Tokyo',
    price: 1800,
    duration: 6,
    rating: 4.7,
    description: 'Discover the blend of tradition and modernity',
    highlights: ['Senso-ji Temple', 'Mount Fuji', 'Traditional Tea Ceremony']
  },
  {
    id: 3,
    destination: 'Bali',
    image: 'https://via.placeholder.com/400x300?text=Bali',
    price: 1200,
    duration: 5,
    rating: 4.9,
    description: 'Relax in tropical paradise',
    highlights: ['Beach Resorts', 'Temples', 'Rice Terraces']
  }
];

export const activities = [
  {
    id: 1,
    name: 'Guided City Tour',
    description: 'Professional guided tour of the city highlights',
    image: 'https://via.placeholder.com/300x200?text=CityTour',
    duration: '4 hours',
    maxParticipants: 20,
    price: 75,
    rating: 4.8,
    reviews: 230,
    difficulty: 'Easy'
  },
  {
    id: 2,
    name: 'Adventure Trek',
    description: 'Exciting hiking and trekking experience',
    image: 'https://via.placeholder.com/300x200?text=Trek',
    duration: '8 hours',
    maxParticipants: 15,
    price: 120,
    rating: 4.6,
    reviews: 180,
    difficulty: 'Hard'
  },
  {
    id: 3,
    name: 'Cultural Workshop',
    description: 'Learn traditional crafts and culture',
    image: 'https://via.placeholder.com/300x200?text=Workshop',
    duration: '3 hours',
    maxParticipants: 10,
    price: 60,
    rating: 4.9,
    reviews: 320,
    difficulty: 'Easy'
  }
];

export const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    avatar: 'https://via.placeholder.com/40x40?text=JD'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    avatar: 'https://via.placeholder.com/40x40?text=JS'
  }
];

export const reviews = [
  {
    id: 1,
    name: 'Traveler 1',
    date: '2024-01-20',
    rating: 5,
    comment: 'Amazing experience! Highly recommended for everyone.'
  },
  {
    id: 2,
    name: 'Traveler 2',
    date: '2024-01-15',
    rating: 4,
    comment: 'Great trip, but a bit crowded during peak hours.'
  },
  {
    id: 3,
    name: 'Traveler 3',
    date: '2024-01-10',
    rating: 5,
    comment: 'Perfect! Exactly what I expected. Will book again.'
  }
];

export const bookingStatusOptions = ['pending', 'confirmed', 'cancelled', 'completed'];
