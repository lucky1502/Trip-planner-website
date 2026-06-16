# Trip Planner - Complete Production Ready App

A modern, full-featured web application for planning and booking trips with ease. Built with React, Vite, and Context API.

## Features

### Core Features
- 🌍 Explore popular destinations
- 📅 Plan your trip with an interactive planner
- 🏨 Browse accommodations and activities
- 💳 Book trips and accommodations
- ⭐ Read and write reviews
- 🔍 Search and filter destinations
- 📊 View detailed itineraries

### Advanced Features
- 👤 User Authentication (Login/Register)
- ❤️ Favorites System
- 📋 Booking History & Management
- 💳 Payment Integration
- 🔔 Notifications
- 👥 User Profile Management
- 🗺️ Destination Details
- 📝 Review Form & Comments

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Routing**: React Router
- **State Management**: Context API
- **HTTP Client**: Axios
- **Styling**: CSS3
- **Mock Data**: JavaScript Objects

## Project Structure

```
trip-planner/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── PlaceCard.jsx
│   │   ├── Timeline.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── BookingModal.jsx
│   │   ├── ReviewSection.jsx
│   │   ├── ReviewForm.jsx
│   │   ├── AccommodationCard.jsx
│   │   ├── ActivityCard.jsx
│   │   ├── TripCard.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── PaymentForm.jsx
│   │   ├── Notifications.jsx
│   │   └── ...
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Planner.jsx
│   │   ├── Result.jsx
│   │   ├── DestinationDetail.jsx
│   │   ├── UserProfile.jsx
│   │   ├── BookingHistory.jsx
│   │   ├── Favorites.jsx
│   │   ├── Login.jsx
│   │   └── ...
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── FavoritesContext.jsx
│   │   ├── BookingContext.jsx
│   │   └── NotificationContext.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   ├── home.css
│   │   ├── planner.css
│   │   ├── result.css
│   │   └── components.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── .env
├── .env.production
├── .gitignore
├── .eslintrc.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/trip-planner.git
cd trip-planner
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building

Build the project for production:
```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Environment Variables

Configure the following in `.env`:

```
VITE_API_BASE_URL=http://localhost:3001/api
VITE_APP_NAME=Trip Planner
VITE_APP_VERSION=1.0.0
```

## Authentication

The app includes a complete authentication system:

- **Login Page** - User authentication
- **Register Page** - New user registration
- **Protected Routes** - Route guards for authenticated users
- **Auth Context** - Global authentication state

## Pages

- **Home** - Landing page with popular destinations
- **Login** - User authentication
- **Planner** - Trip planning interface
- **Result** - Generated itinerary
- **DestinationDetail** - Detailed destination information
- **Favorites** - Saved favorite trips
- **BookingHistory** - Past and current bookings
- **UserProfile** - User account management

## State Management

### AuthContext
- User login/logout
- User registration
- Current user state
- Authentication tokens

### FavoritesContext
- Add/remove favorites
- Get favorites list
- Favorite status checking

### BookingContext
- Create booking
- Get bookings history
- Update booking status
- Cancel booking

### NotificationContext
- Show/hide notifications
- Notification types
- Auto-dismiss

## Components

### Authentication Components
- LoginForm - User login
- RegisterForm - New user registration

### Display Components
- PlaceCard - Destination preview
- TripCard - Trip package
- AccommodationCard - Accommodation option
- ActivityCard - Activity listing

### Booking Components
- BookingModal - Booking interface
- PaymentForm - Payment processing
- ReviewForm - Review submission

### Feature Components
- ReviewSection - Display reviews
- Notifications - Alert notifications
- Timeline - Itinerary timeline

## API Integration

The app supports both mock data and real API integration:

### Mock Data Endpoints
- All data is stored in `src/data/mockData.js`
- Suitable for development and testing

### Real API Integration
- Update `src/services/api.js` for your backend
- Configure API base URL in `.env`

## Styling

All styles are organized by component:

- `home.css` - Home page styles
- `planner.css` - Planner page styles
- `result.css` - Results page styles
- `components.css` - Component styles

## Key Features Explained

### User Authentication
- Secure login/register
- Session management
- Protected routes

### Favorites System
- Save favorite trips
- Manage wishlist
- Quick access to favorites

### Booking Management
- Book trips and accommodations
- View booking history
- Cancel bookings
- Track booking status

### Payment Integration
- Payment form component
- Multiple payment methods
- Secure checkout

### Reviews & Ratings
- Submit reviews
- View customer ratings
- Rate experiences

### Notifications
- Real-time alerts
- Toast notifications
- Success/Error messages

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@tripplanner.com or open an issue on GitHub.

## Future Roadmap

- [ ] Real database integration (MongoDB/Firebase)
- [ ] Advanced search and filtering
- [ ] Social sharing features
- [ ] Mobile app
- [ ] AI-powered recommendations
- [ ] Multi-language support
- [ ] Real-time notifications
- [ ] Video tutorials

## Authors

Trip Planner Team

## Acknowledgments

- React community
- Vite team
- All contributors
