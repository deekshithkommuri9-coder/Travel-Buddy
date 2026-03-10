// Trip Management Logic

let trips = JSON.parse(localStorage.getItem('trips')) || [];
let editingTripId = null;

// Trip Modal Elements
const tripModal = document.getElementById('tripModal');
const tripForm = document.getElementById('tripForm');
const addTripBtn = document.getElementById('addTripBtn');
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');

// Open modal for adding trip
addTripBtn.addEventListener('click', () => {
    editingTripId = null;
    modalTitle.textContent = 'Add New Trip';
    tripForm.reset();
    tripModal.classList.add('active');
});

// Close modal
closeModal.addEventListener('click', () => {
    tripModal.classList.remove('active');
});

// Trip Form Submission
tripForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const destination = document.getElementById('tripDestination').value.trim();
    const startDate = document.getElementById('tripStartDate').value;
    const endDate = document.getElementById('tripEndDate').value;
    const budget = document.getElementById('tripBudget').value;
    const type = document.getElementById('tripType').value;
    const notes = document.getElementById('tripNotes').value.trim();
    
    // Get the image URL stored by places.js
    const tripImage = tripForm.dataset.tempImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400';
    
    if (new Date(endDate) < new Date(startDate)) {
        showToast('End date cannot be before start date', 'error');
        return;
    }
    
    if (editingTripId) {
        const tripIndex = trips.findIndex(t => t.id === editingTripId);
        if (tripIndex !== -1) {
            trips[tripIndex] = { ...trips[tripIndex], destination, startDate, endDate, budget: parseFloat(budget), type, notes };
            showToast('Trip updated successfully!');
        }
    } else {
        const newTrip = {
            id: Date.now().toString(),
            destination,
            startDate,
            endDate,
            budget: parseFloat(budget),
            image: tripImage, // Saving the photo URL here
            type,
            notes,
            createdAt: new Date().toISOString()
        };
        trips.push(newTrip);
        showToast('Trip added successfully!');
    }
    
    localStorage.setItem('trips', JSON.stringify(trips));
    delete tripForm.dataset.tempImage; // Clear temporary photo data
    tripForm.reset();
    tripModal.classList.remove('active');
    displayTrips();
    updateStats();
});

// Display all trips
function displayTrips() {
    const tripsContainer = document.getElementById('tripsContainer');
    const recentTripsContainer = document.getElementById('recentTripsContainer');
    
    if (trips.length === 0) {
        if (tripsContainer) tripsContainer.innerHTML = '<p style="text-align: center; padding: 2rem; opacity: 0.7;">No trips yet.</p>';
        return;
    }
    
    const sortedTrips = [...trips].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
    if (tripsContainer) tripsContainer.innerHTML = sortedTrips.map(trip => createTripCard(trip)).join('');
    if (recentTripsContainer) recentTripsContainer.innerHTML = sortedTrips.slice(0, 3).map(trip => createTripCard(trip)).join('');
}

// Create trip card HTML with Photo Support

// Updated createTripCard for trips.js
function createTripCard(trip) {
    const today = new Date();
    const startDate = new Date(trip.startDate);
    const endDate = new Date(trip.endDate);
    
    let status = 'completed';
    let statusText = 'Completed';
    let countdown = '';
    
    if (startDate > today) {
        status = 'upcoming';
        statusText = 'Upcoming';
        const daysUntil = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));
        countdown = `
            <div class="trip-countdown">
                <p>Countdown</p>
                <strong>${daysUntil} days</strong>
            </div>
        `;
    } else if (endDate >= today && startDate <= today) {
        status = 'ongoing';
        statusText = 'Ongoing';
    }
    
    // Restructured HTML: Image is now a separate element ABOVE the content
    return `
        <div class="trip-card glass-card" data-testid="trip-card-${trip.id}">
            <div class="trip-card-image" style="height: 180px; width: 100%; background-image: url('${trip.image || ''}'); background-size: cover; background-position: center; border-radius: var(--radius-md) var(--radius-md) 0 0; margin: -24px -24px 16px -24px; width: calc(100% + 48px);">
                <div class="trip-badge ${status}" style="top: 10px; right: 10px;">${statusText}</div>
            </div>
            <h3 data-testid="trip-destination-${trip.id}">${trip.destination}</h3>
            <div class="trip-info">
                <div class="trip-info-item">
                    <i class="ph ph-calendar"></i>
                    <span>${formatDate(trip.startDate)} - ${formatDate(trip.endDate)}</span>
                </div>
                <div class="trip-info-item">
                    <i class="ph ph-currency-dollar"></i>
                    <span>Budget: $${trip.budget.toFixed(2)}</span>
                </div>
                <div class="trip-info-item">
                    <i class="ph ph-users"></i>
                    <span>${trip.type}</span>
                </div>
            </div>
            ${countdown}
            <div class="trip-actions">
                <button class="btn-edit" onclick="editTrip('${trip.id}')">
                    <i class="ph ph-pencil"></i> Edit
                </button>
                <button class="btn-delete" onclick="deleteTrip('${trip.id}')">
                    <i class="ph ph-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
}


function deleteTrip(id) {
    if (!confirm('Delete this trip?')) return;
    trips = trips.filter(t => t.id !== id);
    localStorage.setItem('trips', JSON.stringify(trips));
    displayTrips();
    updateStats();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function updateStats() {
    const totalTripsEl = document.getElementById('totalTrips');
    if (totalTripsEl) totalTripsEl.textContent = trips.length;
}

displayTrips();
window.editTrip = editTrip;
window.deleteTrip = deleteTrip;