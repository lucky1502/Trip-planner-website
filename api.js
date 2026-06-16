// API service for Trip Planner
import { destinations, activities } from '../data/mockData';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * AI-powered itinerary generation
 */
const generateAIItinerary = async (destination, days, budget, interests) => {
  // Enhanced AI-like itinerary generation with realistic details
  const destinationData = destinations.find(d => 
    d.name.toLowerCase() === destination.toLowerCase()
  ) || destinations[0];

  // Generate detailed daily activities
  const dailyActivities = [];
  const dailyBudget = budget / days;
  
  for (let i = 0; i < days; i++) {
    const attractions = destinationData.attractions || [];
    const accommodations = destinationData.accommodations || [];
    
    const day = {
      day: i + 1,
      date: new Date(new Date().getTime() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      title: i === 0 ? 'Arrival & Exploration' : i === days - 1 ? 'Last Day & Departure' : `Day ${i + 1} Adventure`,
      morning: {
        activity: attractions[i % attractions.length]?.name || 'Local exploration',
        description: attractions[i % attractions.length]?.description || 'Explore local attractions',
        cost: attractions[i % attractions.length]?.price || 0,
        duration: '3-4 hours'
      },
      afternoon: {
        activity: attractions[(i + 1) % attractions.length]?.name || 'Museum or cultural site',
        description: attractions[(i + 1) % attractions.length]?.description || 'Visit museums and cultural sites',
        cost: attractions[(i + 1) % attractions.length]?.price || 35,
        duration: '3-4 hours'
      },
      evening: {
        activity: 'Dinner & local experience',
        description: 'Enjoy authentic cuisine and local culture',
        cost: 60,
        duration: '2-3 hours'
      },
      accommodation: accommodations[i % accommodations.length] || accommodations[0],
      meals: {
        breakfast: 'Hotel breakfast or local café ($10-15)',
        lunch: 'Local restaurant ($25-40)',
        dinner: 'Fine dining experience ($50-80)'
      },
      totalDayCost: dailyBudget,
      tips: [
        'Book tickets in advance for popular attractions',
        'Use public transport for better experience',
        'Try local cuisine for authentic experience',
        'Wear comfortable shoes for walking'
      ]
    };
    
    dailyActivities.push(day);
  }

  return dailyActivities;
};

/**
 * Generate an itinerary based on trip parameters
 * @param {Object} tripData - Trip information
 * @param {string} tripData.destination - Travel destination
 * @param {string} tripData.startDate - Start date
 * @param {string} tripData.endDate - End date
 * @param {number} tripData.budget - Budget in USD
 * @param {Array} tripData.interests - User interests
 * @returns {Promise} - Itinerary data
 */
export const generateItinerary = async (tripData) => {
  try {
    // Simulate API delay for AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Find destination from mock data
    const destination = destinations.find(d => 
      d.name.toLowerCase() === tripData.destination.toLowerCase()
    ) || destinations[0];

    // Calculate number of days
    const startDate = new Date(tripData.startDate);
    const endDate = new Date(tripData.endDate);
    const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

    // Generate AI itinerary
    const dailyItinerary = await generateAIItinerary(
      tripData.destination,
      Math.max(1, days),
      tripData.budget || 5000,
      tripData.interests || []
    );

    // Calculate total cost
    const totalCost = dailyItinerary.reduce((sum, day) => {
      return sum + day.morning.cost + day.afternoon.cost + day.evening.cost + 150; // +150 for meals
    }, 0);

    // Generate mock itinerary with AI details
    const itinerary = {
      destination: destination.name,
      country: destination.country,
      description: destination.description,
      startDate: tripData.startDate,
      endDate: tripData.endDate,
      days: Math.max(1, days),
      budget: tripData.budget || 5000,
      totalCost: totalCost,
      estimatedBudgetPerDay: (tripData.budget || 5000) / Math.max(1, days),
      dailyItinerary: dailyItinerary,
      accommodations: destination.accommodations || [],
      attractions: destination.attractions || [],
      reviews: destination.reviews || [],
      highlights: destination.highlights || [],
      packing: [
        'Comfortable walking shoes',
        'Weather-appropriate clothing',
        'Camera for memorable moments',
        'Travel documents and insurance',
        'Phone charger and portable power bank',
        'Universal adapter',
        'First aid kit'
      ],
      tips: [
        'Book accommodations in advance',
        'Use public transportation or taxis',
        'Learn basic local phrases',
        'Try local cuisine',
        'Visit less crowded areas',
        'Take insurance for travel'
      ]
    };

    return itinerary;
  } catch (error) {
    console.error('Error generating itinerary:', error);
    throw error;
  }
};

/**
 * Get popular destinations
 * @returns {Promise} - List of popular places
 */
export const getPopularDestinations = async () => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return destinations;
  } catch (error) {
    console.error('Error fetching destinations:', error);
    throw error;
  }
};

/**
 * Search for places based on query
 * @param {string} query - Search query
 * @returns {Promise} - Search results
 */
export const searchPlaces = async (query) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const results = destinations.filter(d => 
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.description.toLowerCase().includes(query.toLowerCase())
    );
    
    return results.length > 0 ? results : destinations;
  } catch (error) {
    console.error('Error searching places:', error);
    throw error;
  }
};

/**
 * Get place details
 * @param {string} placeId - Place ID
 * @returns {Promise} - Place details
 */
export const getPlaceDetails = async (placeId) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const place = destinations.find(d => d.id === parseInt(placeId));
    return place || destinations[0];
  } catch (error) {
    console.error('Error fetching place details:', error);
    throw error;
  }
};
