/**
 * Smart Placement Portal - Dashboard Controller
 * Course Code: 23IT721 - Assignment 1
 * Script Logic for client-side interactions, tab switching, and validations.
 */

// DOM Load Setup
document.addEventListener('DOMContentLoaded', () => {
    // Check url hash for section navigation
    const hash = window.location.hash.substring(1);
    if (hash && ['home', 'dashboard', 'services', 'reports', 'about', 'contact', 'logout'].includes(hash)) {
        activateSection(hash);
    }

    // Trigger initial stats counter load
    animateStats();
});

/**
 * Tab Switching Controller
 * @param {Event} event - Link click event
 * @param {string} sectionId - Target section matching HTML element ID
 */
function switchTab(event, sectionId) {
    if (event) {
        event.preventDefault();
    }
    
    activateSection(sectionId);
    
    // Update browser URL hash quietly
    window.history.pushState(null, null, `#${sectionId}`);
    
    // Auto-close sidebar on mobile devices once link is selected
    const sidebar = document.querySelector('.sidebar');
    if (sidebar.classList.contains('mobile-open')) {
        sidebar.classList.remove('mobile-open');
    }
}

/**
 * Activates target section and updates nav indicators
 * @param {string} sectionId - HTML section ID to display
 */
function activateSection(sectionId) {
    // 1. Hide all sections and remove active class
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => sec.classList.remove('active'));

    // 2. Remove active class from all nav items
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));

    // 3. Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // 4. Highlight active nav link
    const activeLink = document.querySelector(`a[href="#${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // 5. Update main header title dynamically
    const headerTitle = document.getElementById('currentSectionTitle');
    if (headerTitle) {
        let titleText = sectionId;
        if (sectionId === 'home') titleText = 'Home Overview';
        else if (sectionId === 'about') titleText = 'About Assignment';
        headerTitle.textContent = titleText;
    }

    // 6. Trigger specific animations based on selected tab
    if (sectionId === 'dashboard') {
        animateStats();
    }
}

/**
 * Mobile Sidebar Toggle Handler
 */
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('mobile-open');
}

/**
 * Animated statistics counts for dashboard impact
 */
function animateStats() {
    const statCards = [
        { id: 'statTotalUsers', endVal: 2840, format: (v) => v.toLocaleString() },
        { id: 'statActiveUsers', endVal: 1420, format: (v) => v.toLocaleString() },
        { id: 'statRevenue', endVal: 14820, format: (v) => '$' + v.toLocaleString() },
        { id: 'statTransactions', endVal: 912, format: (v) => v },
        { id: 'statNotifications', endVal: 42, format: (v) => v },
        { id: 'statPendingTasks', endVal: 7, format: (v) => v }
    ];

    statCards.forEach(stat => {
        const cardEl = document.getElementById(stat.id);
        if (!cardEl) return;
        
        const valueEl = cardEl.querySelector('.stat-value');
        if (!valueEl) return;

        let start = 0;
        const duration = 800; // milliseconds
        const stepTime = 15;
        const increment = stat.endVal / (duration / stepTime);

        // Simple counter function
        const timer = setInterval(() => {
            start += increment;
            if (start >= stat.endVal) {
                clearInterval(timer);
                valueEl.textContent = stat.format(stat.endVal);
            } else {
                valueEl.textContent = stat.format(Math.floor(start));
            }
        }, stepTime);
    });
}

/**
 * Form Submit Callback & Validation
 * @param {Event} e - Form Submission Event
 */
function handleRegistration(e) {
    e.preventDefault();
    
    const form = document.getElementById('registrationForm');
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const genderEl = document.querySelector('input[name="gender"]:checked');
    const dob = document.getElementById('regDob').value;
    const address = document.getElementById('regAddress').value;

    if (!genderEl) {
        alert('Please select your gender');
        return;
    }

    // Success alert and state display
    alert(`🎉 Registration Successful!\n\nProfile Registered:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nGender: ${genderEl.value}\nDOB: ${dob}\nAddress: ${address}\n\nWelcome to Smart Placement Portal.`);
    
    // Clear the form fields
    form.reset();
}

/**
 * Logout - Relogin Mock Simulation
 */
function loginSimulation() {
    alert("Session active again! Welcome back, John Doe.");
    switchTab(null, 'home');
}
