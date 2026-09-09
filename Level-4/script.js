/**
 * VYBE - Front-End Interaction (Level 4)
 * Pure Vanilla JavaScript implementation
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize Event Listeners
    setupEventListeners();

});

function setupEventListeners() {
    // Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.addEventListener('click', filterEvents));

    // Show/Hide Details
    const detailsBtns = document.querySelectorAll('.toggle-details-btn');
    detailsBtns.forEach(btn => btn.addEventListener('click', toggleEventDetails));

    // Book Ticket Buttons
    const bookBtns = document.querySelectorAll('.book-btn');
    bookBtns.forEach(btn => btn.addEventListener('click', selectEvent));

    // Ticket Counter (+ / -)
    document.getElementById('btn-minus').addEventListener('click', () => updateTicketCount(-1));
    document.getElementById('btn-plus').addEventListener('click', () => updateTicketCount(1));

    // Form Submission
    document.getElementById('bookingForm').addEventListener('submit', submitBooking);

    // Close Modal
    document.getElementById('closeModalBtn').addEventListener('click', () => {
        document.getElementById('successModal').classList.add('hidden');
    });
}

/**
 * Filter Events based on category
 */
function filterEvents(e) {
    // Update active button state
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Get selected category
    const category = e.target.getAttribute('data-category');
    
    // Filter logic
    const cards = document.querySelectorAll('.event-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex'; // Show
        } else {
            card.style.display = 'none'; // Hide
        }
    });
}

/**
 * Smoothly Show/Hide event details
 */
function toggleEventDetails(e) {
    const btn = e.currentTarget;
    const detailsDiv = btn.nextElementSibling; // Targets .event-details-content
    
    btn.classList.toggle('open');
    
    if (detailsDiv.classList.contains('show')) {
        detailsDiv.classList.remove('show');
        btn.innerHTML = 'Show Details <span>▼</span>';
    } else {
        detailsDiv.classList.add('show');
        btn.innerHTML = 'Hide Details <span>▲</span>';
    }
}

/**
 * Handle "Book Ticket" click on an event card
 */
function selectEvent(e) {
    const clickedBtn = e.target;
    
    // 1. Reset all buttons back to default state
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.innerHTML = 'Book Ticket';
        btn.classList.remove('btn-selected');
    });

    // 2. Change clicked button state
    clickedBtn.innerHTML = '✓ TICKET SELECTED';
    clickedBtn.classList.add('btn-selected');

    // 3. Update the select dropdown in the form automatically
    const eventValue = clickedBtn.getAttribute('data-event-val');
    const selectDropdown = document.getElementById('eventSelection');
    selectDropdown.value = eventValue;

    // 4. Smooth scroll user to the booking form
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Update the custom ticket counter UI [ - ] 1 [ + ]
 */
function updateTicketCount(change) {
    const input = document.getElementById('ticketCount');
    let currentValue = parseInt(input.value);

    // Calculate new value
    let newValue = currentValue + change;

    // Prevent invalid values (Must be between 1 and 10)
    if (newValue >= 1 && newValue <= 10) {
        input.value = newValue;
    }
}

/**
 * Custom Front-End Validation
 * Returns true if valid, false if errors exist
 */
function validateBookingForm() {
    let isValid = true;

    // Get DOM Elements
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const eventInput = document.getElementById('eventSelection');
    const ticketInput = document.getElementById('ticketCount');

    // Name Validation
    if (nameInput.value.trim() === '') {
        showError(nameInput, 'err-fullName');
        isValid = false;
    } else {
        clearError(nameInput, 'err-fullName');
    }

    // Email Validation (Simple Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'err-email');
        isValid = false;
    } else {
        clearError(emailInput, 'err-email');
    }

    // Event Selection Validation
    if (eventInput.value === '') {
        showError(eventInput, 'err-event');
        isValid = false;
    } else {
        clearError(eventInput, 'err-event');
    }

    // Ticket Validation (Fallback check)
    const ticketVal = parseInt(ticketInput.value);
    if (isNaN(ticketVal) || ticketVal < 1) {
        showError(ticketInput.parentElement, 'err-tickets'); // highlight container
        isValid = false;
    } else {
        clearError(ticketInput.parentElement, 'err-tickets');
    }

    return isValid;
}

/**
 * Handle form submission
 */
function submitBooking(e) {
    e.preventDefault(); // Stop page from refreshing

    // Run custom validation
    if (validateBookingForm()) {
        showNotification();
    }
}

/**
 * Show Premium Success Notification
 */
function showNotification() {
    // Show Modal
    const modal = document.getElementById('successModal');
    modal.classList.remove('hidden');

    // Reset Form and Buttons
    document.getElementById('bookingForm').reset();
    document.getElementById('ticketCount').value = "1"; // Reset counter
    
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.innerHTML = 'Book Ticket';
        btn.classList.remove('btn-selected');
    });
}

// Utility function to show errors
function showError(inputElement, errorId) {
    inputElement.classList.add('input-error');
    document.getElementById(errorId).style.display = 'block';
}

// Utility function to clear errors
function clearError(inputElement, errorId) {
    inputElement.classList.remove('input-error');
    document.getElementById(errorId).style.display = 'none';
}