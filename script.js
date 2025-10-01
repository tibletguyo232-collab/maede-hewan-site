document.addEventListener('DOMContentLoaded', function() {
  // Language Toggle Functionality
  const languageButtons = document.querySelectorAll('.language-toggle button');
  languageButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      languageButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      
      // Hide all language content
      document.querySelectorAll('.lang').forEach(el => {
        el.classList.remove('active');
      });
      
      // Show content for selected language
      const lang = this.id.split('-')[1];
      document.querySelectorAll(`.lang.${lang}`).forEach(el => {
        el.classList.add('active');
      });
      
      // Save language preference
      localStorage.setItem('preferredLanguage', lang);
    });
  });

  // Set initial language from localStorage or default to Amharic
  const preferredLanguage = localStorage.getItem('preferredLanguage') || 'am';
  document.getElementById(`lang-${preferredLanguage}`).click();

  // Mobile Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', function() {
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        nav.classList.remove('active');
        hamburger.classList.remove('active');
      }
    });
  });

  // Modal functionality
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const loginModal = document.getElementById('loginModal');
  const registerModal = document.getElementById('registerModal');
  const showRegister = document.getElementById('showRegister');
  const showLogin = document.getElementById('showLogin');
  const closeButtons = document.querySelectorAll('.close-modal');

  // Open modals
  loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'block';
  });
  
  registerBtn.addEventListener('click', () => {
    registerModal.style.display = 'block';
  });
  
  showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'none';
    registerModal.style.display = 'block';
  });
  
  showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.style.display = 'none';
    loginModal.style.display = 'block';
  });

  // Close modals
  closeButtons.forEach(button => {
    button.addEventListener('click', () => {
      loginModal.style.display = 'none';
      registerModal.style.display = 'none';
    });
  });
  
  // Close when clicking outside modal
  window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
      loginModal.style.display = 'none';
    }
    if (e.target === registerModal) {
      registerModal.style.display = 'none';
    }
  });

  // Form submissions
  document.getElementById('registrationForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const formData = {
      name: document.getElementById('fullName').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      language: document.getElementById('language').value,
      message: document.getElementById('message').value
    };
    
    try {
      const response = await fetch('/api/register-interest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (response.ok) {
        alert('Thank you for your interest! We will contact you soon.');
        this.reset();
      } else {
        alert('Error: ' + (result.message || 'Failed to submit form'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while submitting the form');
    }
  });

  document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const formData = {
      email: document.getElementById('loginEmail').value,
      password: document.getElementById('loginPassword').value,
      remember: document.getElementById('rememberMe').checked
    };
    
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (response.ok) {
        localStorage.setItem('authToken', result.token);
        alert('Login successful!');
        loginModal.style.display = 'none';
        // Redirect or update UI for logged in user
      } else {
        alert('Error: ' + (result.message || 'Login failed'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred during login');
    }
  });

  document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirm').value;
    
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    const formData = {
      name: document.getElementById('registerName').value,
      email: document.getElementById('registerEmail').value,
      password: password,
      language: document.getElementById('registerLanguage').value
    };
    
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (response.ok) {
        alert('Registration successful! Please login.');
        registerModal.style.display = 'none';
        loginModal.style.display = 'block';
        this.reset();
      } else {
        alert('Error: ' + (result.message || 'Registration failed'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred during registration');
    }
  });

  document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const formData = {
      name: document.getElementById('contactName').value,
      email: document.getElementById('contactEmail').value,
      message: document.getElementById('contactMessage').value
    };
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (response.ok) {
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
      } else {
        alert('Error: ' + (result.message || 'Failed to send message'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while sending your message');
    }
  });

  // Load dynamic content
  loadMonthlyTheme();
  loadCalendar();
  loadGallery();

  // Active nav link based on scroll position
  window.addEventListener('scroll', setActiveNavLink);
});

async function loadMonthlyTheme() {
  try {
    const response = await fetch('/api/monthly-theme');
    const theme = await response.json();
    
    const themeContainer = document.getElementById('theme-container');
    themeContainer.innerHTML = `
      <div class="theme-card">
        <div class="theme-image">
          <img src="${theme.image}" alt="${theme.title}">
        </div>
        <div class="theme-details">
          <h3>${theme.title}</h3>
          <p class="theme-date">${theme.date}</p>
          <div class="theme-description">
            <p class="lang am active">${theme.description.am}</p>
            <p class="lang en">${theme.description.en}</p>
            <p class="lang or">${theme.description.or}</p>
          </div>
          <a href="#" class="btn btn-outline">Learn More</a>
        </div>
      </div>
    `;
  } catch (error) {
    console.error('Error loading monthly theme:', error);
  }
}

async function loadCalendar() {
  try {
    const response = await fetch('/api/calendar');
    const events = await response.json();
    
    const calendarContainer = document.getElementById('calendar-container');
    calendarContainer.innerHTML = `
      <div class="calendar-header">
        <button id="prev-month"><i class="fas fa-chevron-left"></i></button>
        <h3 id="current-month">${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
        <button id="next-month"><i class="fas fa-chevron-right"></i></button>
      </div>
      <div class="calendar-grid" id="calendar-grid">
        <!-- Calendar days will be generated here -->
      </div>
      <div class="calendar-events">
        <h4>Upcoming Events</h4>
        <ul id="events-list">
          ${events.map(event => `
            <li>
              <span class="event-date">${new Date(event.date).toLocaleDateString()}</span>
              <span class="event-title">${event.title}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
    
    // Generate calendar days
    generateCalendarDays();
    
    // Add event listeners for month navigation
    document.getElementById('prev-month').addEventListener('click', () => {
      // Previous month logic
    });
    
    document.getElementById('next-month').addEventListener('click', () => {
      // Next month logic
    });
  } catch (error) {
    console.error('Error loading calendar:', error);
  }
}

function generateCalendarDays() {
  // Implementation for generating calendar days
  // This would include logic for displaying days of the month
  // and marking days with events
}

async function loadGallery() {
  try {
    const response = await fetch('/api/gallery');
    const images = await response.json();
    
    const galleryContainer = document.getElementById('gallery-container');
    galleryContainer.innerHTML = images.map(image => `
      <div class="gallery-item">
        <img src="${image.url}" alt="${image.caption}">
        <div class="gallery-caption">${image.caption}</div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading gallery:', error);
  }
}

function setActiveNavLink() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}