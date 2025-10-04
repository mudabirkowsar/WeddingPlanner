// src/constants/StaticData.js

export const initialChecklist = [
    { id: '1', task: 'Book the Main Venue', completed: false, category: 'Venue' },
    { id: '2', task: 'Finalize Catering Menu', completed: false, category: 'Food' },
    { id: '3', task: 'Send out Save the Dates', completed: true, category: 'Guests' },
    { id: '4', task: 'Hire Wedding Photographer', completed: false, category: 'Vendors' },
    { id: '5', task: 'Buy Wedding Attire', completed: false, category: 'Attire' },
    { id: '6', task: 'Plan Honeymoon Trip', completed: false, category: 'Misc' },
];

export const venueList = [
    {
        id: 'v1',
        name: 'The Grand Ballroom',
        location: 'Downtown City Center',
        priceRange: 15000,
        capacity: 350,
        imageUrl: 'https://placehold.co/400x200/B8860B/FFFFFF?text=Elegant+Venue',
    },
    {
        id: 'v2',
        name: 'Gardenia Mansion',
        location: 'Suburban Hills',
        priceRange: 8000,
        capacity: 150,
        imageUrl: 'https://placehold.co/400x200/3CB371/FFFFFF?text=Lush+Gardens',
    },
    {
        id: 'v3',
        name: 'The Lighthouse Loft',
        location: 'Waterfront District',
        priceRange: 22000,
        capacity: 250,
        imageUrl: 'https://placehold.co/400x200/DC143C/FFFFFF?text=Modern+Loft',
    },
    {
        id: 'v4',
        name: 'Rustic Barn Estate',
        location: 'Rural Countryside',
        priceRange: 6000,
        capacity: 100,
        imageUrl: 'https://placehold.co/400x200/8B4513/FFFFFF?text=Rustic+Charm',
    },
    {
        id: 'v5',
        name: 'Emerald City Hotel',
        location: 'Midtown',
        priceRange: 12000,
        capacity: 400,
        imageUrl: 'https://placehold.co/400x200/333333/F5F5F5?text=Luxury+Hotel',
    },
];
