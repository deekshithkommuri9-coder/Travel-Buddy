// Places Database and Management

const placesDatabase = [
    // Paris, France
    {
        id: '1',
        city: 'Paris',
        name: 'Eiffel Tower',
        category: 'Historical',
        description: 'Iconic iron lattice tower and symbol of Paris, offering stunning city views.',
        image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400',
        coordinates: '48.8584,2.2945'
    },
    {
        id: '2',
        city: 'Paris',
        name: 'Louvre Museum',
        category: 'Historical',
        description: 'World\'s largest art museum housing thousands of works including the Mona Lisa.',
        image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400',
        coordinates: '48.8606,2.3376'
    },
    {
        id: '3',
        city: 'Paris',
        name: 'French Cuisine Tour',
        category: 'Food',
        description: 'Experience authentic French gastronomy with croissants, wine, and cheese.',
        image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400',
        coordinates: '48.8566,2.3522'
    },
    
    // Tokyo, Japan
    {
        id: '4',
        city: 'Tokyo',
        name: 'Mount Fuji',
        category: 'Nature',
        description: 'Japan\'s highest mountain and an iconic symbol with breathtaking natural beauty.',
        image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=400',
        coordinates: '35.3606,138.7274'
    },
    {
        id: '5',
        city: 'Tokyo',
        name: 'Senso-ji Temple',
        category: 'Historical',
        description: 'Tokyo\'s oldest temple with stunning architecture and vibrant atmosphere.',
        image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400',
        coordinates: '35.7148,139.7967'
    },
    {
        id: '6',
        city: 'Tokyo',
        name: 'Sushi Experience',
        category: 'Food',
        description: 'Authentic Japanese sushi prepared by master chefs in traditional settings.',
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
        coordinates: '35.6762,139.6503'
    },
    
    // New York, USA
    {
        id: '7',
        city: 'New York',
        name: 'Central Park',
        category: 'Nature',
        description: 'Urban oasis with beautiful landscapes, lakes, and recreational activities.',
        image: 'https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=400',
        coordinates: '40.7829,-73.9654'
    },
    {
        id: '8',
        city: 'New York',
        name: 'Statue of Liberty',
        category: 'Historical',
        description: 'Iconic symbol of freedom and democracy welcoming visitors to New York.',
        image: 'https://images.unsplash.com/photo-1508970674876-0fc0edf032e4?w=400',
        coordinates: '40.6892,-74.0445'
    },
    {
        id: '9',
        city: 'New York',
        name: 'Times Square',
        category: 'Adventure',
        description: 'Vibrant commercial intersection known for bright lights and Broadway theaters.',
        image: 'https://images.unsplash.com/photo-1519091593679-4747181c3b27?w=400',
        coordinates: '40.7580,-73.9855'
    },
    
    // London, UK
    {
        id: '10',
        city: 'London',
        name: 'Tower Bridge',
        category: 'Historical',
        description: 'Victorian bridge featuring stunning Gothic architecture and panoramic views.',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400',
        coordinates: '51.5055,-0.0754'
    },
    {
        id: '11',
        city: 'London',
        name: 'Hyde Park',
        category: 'Nature',
        description: 'Historic royal park with serene lakes, gardens, and green spaces.',
        image: 'https://images.unsplash.com/photo-1520986606214-8b456906c813?w=400',
        coordinates: '51.5074,-0.1657'
    },
    {
        id: '12',
        city: 'London',
        name: 'British Food Market',
        category: 'Food',
        description: 'Traditional British cuisine including fish and chips, pies, and afternoon tea.',
        image: 'https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?w=400',
        coordinates: '51.5074,-0.1278'
    },
    
    // Dubai, UAE
    {
        id: '13',
        city: 'Dubai',
        name: 'Burj Khalifa',
        category: 'Adventure',
        description: 'World\'s tallest building offering spectacular views and luxury experiences.',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400',
        coordinates: '25.1972,55.2744'
    },
    {
        id: '14',
        city: 'Dubai',
        name: 'Desert Safari',
        category: 'Adventure',
        description: 'Thrilling desert experience with dune bashing, camel rides, and BBQ.',
        image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=400',
        coordinates: '25.0657,55.1713'
    },
    {
        id: '15',
        city: 'Dubai',
        name: 'Dubai Marina',
        category: 'Nature',
        description: 'Stunning waterfront with modern architecture and scenic walking paths.',
        image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=400',
        coordinates: '25.0805,55.1409'
    },
    
    // Bali, Indonesia
    {
        id: '16',
        city: 'Bali',
        name: 'Ubud Rice Terraces',
        category: 'Nature',
        description: 'Beautiful emerald rice paddies with traditional Balinese irrigation.',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400',
        coordinates: '-8.4095,115.1889'
    },
    {
        id: '17',
        city: 'Bali',
        name: 'Tanah Lot Temple',
        category: 'Historical',
        description: 'Ancient Hindu temple on a rock formation with stunning ocean views.',
        image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400',
        coordinates: '-8.6211,115.0869'
    },
    {
        id: '18',
        city: 'Bali',
        name: 'Beach Surfing',
        category: 'Adventure',
        description: 'World-class surfing spots with perfect waves for all skill levels.',
        image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400',
        coordinates: '-8.7467,115.1681'
    }
];

const placeSearch = document.getElementById('placeSearch');
const placeCategory = document.getElementById('placeCategory');
const placesContainer = document.getElementById('placesContainer');

let favorites = JSON.parse(localStorage.getItem('favoritePlaces')) || [];

// Search and filter places
function filterPlaces() {
    const searchTerm = placeSearch.value.toLowerCase().trim();
    const category = placeCategory.value;
    
    let filtered = placesDatabase;
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(place => 
            place.city.toLowerCase().includes(searchTerm) ||
            place.name.toLowerCase().includes(searchTerm) ||
            place.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(place => place.category === category);
    }
    
    displayPlaces(filtered);
}

// Display places
function displayPlaces(places) {
    if (places.length === 0) {
        placesContainer.innerHTML = '<p style="text-align: center; padding: 2rem; opacity: 0.7;">No places found</p>';
        return;
    }
    
    placesContainer.innerHTML = places.map(place => createPlaceCard(place)).join('');
}

// Create place card HTML - Updated to pass image URL to addToTrip
function createPlaceCard(place) {
    const isFavorite = favorites.includes(place.id);
    
    return `
        <div class="place-card glass-card" data-testid="place-card-${place.id}">
            <div class="place-image" style="background-image: url('${place.image}');" data-testid="place-image-${place.id}">
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite('${place.id}')" data-testid="place-favorite-btn-${place.id}">
                    <i class="ph ${isFavorite ? 'ph-heart-fill' : 'ph-heart'}"></i>
                </button>
            </div>
            <div class="place-content">
                <h3 data-testid="place-name-${place.id}">${place.name}</h3>
                <span class="place-category" data-testid="place-category-${place.id}">${place.category}</span>
                <p class="place-description" data-testid="place-description-${place.id}">${place.description}</p>
                <div class="place-actions">
                    <button class="btn-maps" onclick="openMaps('${place.coordinates}', '${place.name}')" data-testid="place-maps-btn-${place.id}">
                        <i class="ph ph-map-pin"></i> Maps
                    </button>
                    <button class="btn-add-to-trip" onclick="addToTrip('${place.name}', '${place.city}', '${place.image}')" data-testid="place-add-trip-btn-${place.id}">
                        <i class="ph ph-plus"></i> Add to Trip
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Toggle favorite
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(fav => fav !== id);
        showToast('Removed from favorites');
    } else {
        favorites.push(id);
        showToast('Added to favorites!');
    }
    
    localStorage.setItem('favoritePlaces', JSON.stringify(favorites));
    filterPlaces(); // Refresh display
}

// Open Google Maps
function openMaps(coordinates, name) {
    const [lat, lng] = coordinates.split(',');
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    window.open(mapsUrl, '_blank');
}

// Add place to trip - Updated to temporarily store photo URL
function addToTrip(placeName, city, imageUrl) {
    // Pre-fill the trip form with destination
    document.getElementById('tripDestination').value = `${placeName}, ${city}`;
    
    // Store image URL in a data attribute on the trip form for trips.js to access
    const tripForm = document.getElementById('tripForm');
    if (tripForm) {
        tripForm.dataset.tempImage = imageUrl;
    }
    
    // Open the modal by clicking the add button
    document.getElementById('addTripBtn').click();
    showToast('Place added to trip form!');
}

// Event listeners
if (placeSearch) placeSearch.addEventListener('input', filterPlaces);
if (placeCategory) placeCategory.addEventListener('change', filterPlaces);

// Initial display
if (placesContainer) {
    displayPlaces(placesDatabase);
}

// Make functions global
window.toggleFavorite = toggleFavorite;
window.openMaps = openMaps;
window.addToTrip = addToTrip;