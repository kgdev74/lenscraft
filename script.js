// ========================================
// DOM Elements
// ========================================

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const loadingScreen = document.getElementById("loadingScreen");
const navLinks = document.querySelectorAll(".nav-link");
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxPrev = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");
const contactForm = document.getElementById("contactForm");
const navbar = document.getElementById("navbar");

let currentGalleryIndex = 0;

// ========================================
// Initialize on Page Load
// ========================================

window.addEventListener("load", () => {
  // Hide loading screen after 2 seconds
  setTimeout(() => {
    loadingScreen.style.display = "none";
  }, 2000);

  // Initialize dark mode based on system preference
  initTheme();

  // Setup scroll animations
  setupScrollAnimations();
});

// ========================================
// Theme Toggle (Dark/Light Mode)
// ========================================

function initTheme() {
  // Check if user has saved theme preference
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    // Use system preference
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark-mode");
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem("theme", "light");
  }
}

themeToggle.addEventListener("click", () => {
  const isDarkMode = document.body.classList.contains("dark-mode");
  applyTheme(isDarkMode ? "light" : "dark");
});

// ========================================
// Mobile Menu Toggle
// ========================================

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ========================================
// Smooth Scrolling
// ========================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ========================================
// Sticky Navbar
// ========================================

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.15)";
  } else {
    navbar.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.1)";
  }
});

// ========================================
// Back to Top Button
// ========================================

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ========================================
// Scroll Animations
// ========================================

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "slideInUp 0.8s ease forwards";
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".animate-on-scroll").forEach((element) => {
    observer.observe(element);
  });
}

// ========================================
// Portfolio Gallery Filters
// ========================================

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));
    // Add active class to clicked button
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    // Filter gallery items
    galleryItems.forEach((item) => {
      if (
        filterValue === "all" ||
        item.getAttribute("data-category") === filterValue
      ) {
        item.style.display = "block";
        setTimeout(() => {
          item.style.opacity = "1";
        }, 10);
      } else {
        item.style.display = "none";
        item.style.opacity = "0";
      }
    });
  });
});

// ========================================
// Lightbox Gallery
// ========================================

function openLightbox(index) {
  const visibleItems = Array.from(galleryItems).filter(
    (item) => item.style.display !== "none",
  );
  if (index < 0) {
    currentGalleryIndex = visibleItems.length - 1;
  } else if (index >= visibleItems.length) {
    currentGalleryIndex = 0;
  } else {
    currentGalleryIndex = index;
  }

  const currentItem = visibleItems[currentGalleryIndex];
  const img = currentItem.querySelector("img");
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
  lightbox.classList.add("active");
}

function closeLightbox() {
  lightbox.classList.remove("active");
}

function nextImage() {
  const visibleItems = Array.from(galleryItems).filter(
    (item) => item.style.display !== "none",
  );
  openLightbox(currentGalleryIndex + 1);
}

function prevImage() {
  const visibleItems = Array.from(galleryItems).filter(
    (item) => item.style.display !== "none",
  );
  openLightbox(currentGalleryIndex - 1);
}

// Add click event to gallery items
document.querySelectorAll(".lightbox-btn").forEach((btn, index) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openLightbox(index);
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", prevImage);
lightboxNext.addEventListener("click", nextImage);

// Close lightbox when clicking outside the image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("active")) {
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "Escape") closeLightbox();
  }
});

// ========================================
// Contact Form Validation
// ========================================

const formInputs = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  service: document.getElementById("service"),
  message: document.getElementById("message"),
};

const errorMessages = {
  name: document.getElementById("nameError"),
  email: document.getElementById("emailError"),
  phone: document.getElementById("phoneError"),
  service: document.getElementById("serviceError"),
  message: document.getElementById("messageError"),
};

const formMessage = document.getElementById("formMessage");

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePhone(phone) {
  const phoneRegex = /^[0-9\-\+\(\)\s]{10,}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
}

function validateForm() {
  let isValid = true;

  // Clear previous errors
  Object.values(errorMessages).forEach((msg) => msg.classList.remove("show"));
  Object.values(formInputs).forEach((input) => input.classList.remove("error"));
  formMessage.classList.remove("success", "error");

  // Validate Name
  if (formInputs.name.value.trim().length < 3) {
    errorMessages.name.textContent = "Name must be at least 3 characters long";
    errorMessages.name.classList.add("show");
    formInputs.name.classList.add("error");
    isValid = false;
  }

  // Validate Email
  if (!validateEmail(formInputs.email.value)) {
    errorMessages.email.textContent = "Please enter a valid email address";
    errorMessages.email.classList.add("show");
    formInputs.email.classList.add("error");
    isValid = false;
  }

  // Validate Phone
  if (!validatePhone(formInputs.phone.value)) {
    errorMessages.phone.textContent = "Please enter a valid phone number";
    errorMessages.phone.classList.add("show");
    formInputs.phone.classList.add("error");
    isValid = false;
  }

  // Validate Service
  if (formInputs.service.value === "") {
    errorMessages.service.textContent = "Please select a service";
    errorMessages.service.classList.add("show");
    formInputs.service.classList.add("error");
    isValid = false;
  }

  // Validate Message
  if (formInputs.message.value.trim().length < 10) {
    errorMessages.message.textContent =
      "Message must be at least 10 characters long";
    errorMessages.message.classList.add("show");
    formInputs.message.classList.add("error");
    isValid = false;
  }

  return isValid;
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validateForm()) {
    // Simulate form submission
    const formData = {
      name: formInputs.name.value,
      email: formInputs.email.value,
      phone: formInputs.phone.value,
      service: formInputs.service.value,
      message: formInputs.message.value,
      timestamp: new Date().toISOString(),
    };

    // Save to localStorage (simulating backend submission)
    let submissions = JSON.parse(
      localStorage.getItem("formSubmissions") || "[]",
    );
    submissions.push(formData);
    localStorage.setItem("formSubmissions", JSON.stringify(submissions));

    // Show success message
    formMessage.textContent =
      "Thank you! Your message has been sent successfully. We'll get back to you soon!";
    formMessage.classList.add("success");

    // Reset form
    contactForm.reset();

    // Clear success message after 5 seconds
    setTimeout(() => {
      formMessage.classList.remove("success");
    }, 5000);
  }
});

// Real-time validation as user types
Object.keys(formInputs).forEach((key) => {
  formInputs[key].addEventListener("blur", () => {
    const input = formInputs[key];
    const error = errorMessages[key];

    error.classList.remove("show");
    input.classList.remove("error");

    if (key === "name" && input.value.trim().length < 3) {
      error.textContent = "Name must be at least 3 characters long";
      error.classList.add("show");
      input.classList.add("error");
    } else if (key === "email" && !validateEmail(input.value)) {
      error.textContent = "Please enter a valid email address";
      error.classList.add("show");
      input.classList.add("error");
    } else if (key === "phone" && !validatePhone(input.value)) {
      error.textContent = "Please enter a valid phone number";
      error.classList.add("show");
      input.classList.add("error");
    } else if (key === "service" && input.value === "") {
      error.textContent = "Please select a service";
      error.classList.add("show");
      input.classList.add("error");
    } else if (key === "message" && input.value.trim().length < 10) {
      error.textContent = "Message must be at least 10 characters long";
      error.classList.add("show");
      input.classList.add("error");
    }
  });
});

// ========================================
// Read More Button Animation
// ========================================

document.querySelectorAll(".read-more-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    alert(
      `Thank you for your interest in our ${this.parentElement.querySelector("h3").textContent} service! Please contact us for more details.`,
    );
  });
});

// ========================================
// Pricing Button Animation
// ========================================

document.querySelectorAll(".pricing-card .btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const packageName =
      this.closest(".pricing-card").querySelector("h3").textContent;
    alert(
      `You selected the ${packageName}. Please fill out the contact form to complete your booking!`,
    );
  });
});

// ========================================
// Console Log for Debugging
// ========================================

console.log("LensCraft Photography Website Loaded Successfully!");
console.log("All features are active and ready to use.");
