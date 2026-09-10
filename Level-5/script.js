/**
 * VYBE - Final Level 5 Script (QA Audited)
 * Pure Vanilla JS, accessible, responsive, and robust.
 */

document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    initScrollReveal();
});

function setupEventListeners() {
    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', filterEvents));

    // Show/Hide Details
    document.querySelectorAll('.toggle-details-btn').forEach(btn => btn.addEventListener('click', toggleEventDetails));

    // Book Ticket Buttons
    document.querySelectorAll('.book-btn').forEach(btn => btn.addEventListener('click', selectEvent));

    // Ticket Counter (+ / -)
    document.getElementById('btn-minus').addEventListener('click', () => updateTicketCount(-1));
    document.getElementById('btn-plus').addEventListener('click', () => updateTicketCount(1));

    // Dynamic Price Calculation when changing dropdown manually
    document.getElementById('eventSelection').addEventListener('change', calculateTotal);

    // Form Submission
    document.getElementById('bookingForm').addEventListener('submit', submitBooking);

    // Modal Closing (Button & Outside Click)
    const modal = document.getElementById('successModal');
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Mobile Menu Toggle & Outside Click Closing
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent immediate closing
        mainNav.classList.toggle('active');
        const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
        mobileBtn.setAttribute('aria-expanded', !isExpanded);
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('click', (e) => {
        if (mainNav.classList.contains('active') && !mainNav.contains(e.target) && !mobileBtn.contains(e.target)) {
            mainNav.classList.remove('active');
            mobileBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

/**
 * Filter Events based on category
 */
function filterEvents(e) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const category = e.target.getAttribute('data-category');
    const cards = document.querySelectorAll('.event-card');
    
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
            setTimeout(() => card.style.opacity = '1', 50);
        } else {
            card.style.display = 'none';
            card.style.opacity = '0';
        }
    });
}

/**
 * Smoothly Show/Hide event details
 */
function toggleEventDetails(e) {
    const btn = e.currentTarget;
    const detailsDiv = btn.nextElementSibling;
    
    btn.classList.toggle('open');
    
    if (detailsDiv.classList.contains('show')) {
        detailsDiv.classList.remove('show');
        btn.innerHTML = 'Show Details <span>▼</span>';
        btn.setAttribute('aria-expanded', 'false');
    } else {
        detailsDiv.classList.add('show');
        btn.innerHTML = 'Hide Details <span>▲</span>';
        btn.setAttribute('aria-expanded', 'true');
    }
}

/**
 * Handle "Book Ticket" click
 */
function selectEvent(e) {
    const clickedBtn = e.target;
    
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.innerHTML = 'Book Ticket';
        btn.classList.remove('btn-selected');
    });

    clickedBtn.innerHTML = '✓ TICKET SELECTED';
    clickedBtn.classList.add('btn-selected');

    // Update Form Select safely
    const eventValue = clickedBtn.getAttribute('data-event-val');
    const selectElement = document.getElementById('eventSelection');
    if(selectElement && eventValue) {
        selectElement.value = eventValue;
    }

    calculateTotal();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Update custom ticket counter UI and trigger calculation
 */
function updateTicketCount(change) {
    const input = document.getElementById('ticketCount');
    let newValue = parseInt(input.value) + change;

    // Strict boundary enforcement
    if (newValue >= 1 && newValue <= 10) {
        input.value = newValue;
        calculateTotal();
    }
}

/**
 * Calculate dynamic total booking price
 */
function calculateTotal() {
    const eventSelect = document.getElementById('eventSelection');
    const ticketCountInput = document.getElementById('ticketCount');
    const priceDisplay = document.getElementById('totalPriceDisplay');

    if (!eventSelect || !ticketCountInput || !priceDisplay) return;

    const ticketCount = parseInt(ticketCountInput.value) || 1;

    if(eventSelect.selectedIndex > 0) {
        const selectedOption = eventSelect.options[eventSelect.selectedIndex];
        const price = parseInt(selectedOption.getAttribute('data-price')) || 0;
        priceDisplay.textContent = `$${price * ticketCount}`;
    } else {
        priceDisplay.textContent = '$0';
    }
}

/**
 * Custom Form Validation
 */
function validateBookingForm() {
    let isValid = true;
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const eventInput = document.getElementById('eventSelection');
    const ticketInput = document.getElementById('ticketCount');

    if (nameInput.value.trim() === '') { showError(nameInput, 'err-fullName'); isValid = false; }
    else { clearError(nameInput, 'err-fullName'); }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) { showError(emailInput, 'err-email'); isValid = false; }
    else { clearError(emailInput, 'err-email'); }

    if (eventInput.value === '') { showError(eventInput, 'err-event'); isValid = false; }
    else { clearError(eventInput, 'err-event'); }

    const ticketVal = parseInt(ticketInput.value);
    if (isNaN(ticketVal) || ticketVal < 1 || ticketVal > 10) {
        showError(ticketInput.parentElement, 'err-tickets'); isValid = false;
    } else { clearError(ticketInput.parentElement, 'err-tickets'); }

    return isValid;
}

function submitBooking(e) {
    e.preventDefault();
    if (validateBookingForm()) {
        openModal();
    }
}

/**
 * Modal Handling (with accessibility toggles)
 */
function openModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');

    // Reset form states
    document.getElementById('bookingForm').reset();
    document.getElementById('ticketCount').value = "1";
    calculateTotal(); // resets to $0

    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.innerHTML = 'Book Ticket';
        btn.classList.remove('btn-selected');
    });

    // Trap focus inside modal for screen readers
    setTimeout(() => { document.getElementById('closeModalBtn').focus(); }, 100);
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
}

function showError(input, errorId) {
    input.classList.add('input-error');
    document.getElementById(errorId).style.display = 'block';
}

function clearError(input, errorId) {
    input.classList.remove('input-error');
    document.getElementById(errorId).style.display = 'none';
}

/**
 * Intersection Observer for scroll animations
 */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return; 
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -50px 0px" });

    reveals.forEach(reveal => revealObserver.observe(reveal));
}