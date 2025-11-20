// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const navMenu = document.getElementById("navMenu")

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close menu when clicking on nav links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollToTop")

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add("show")
  } else {
    scrollTopBtn.classList.remove("show")
  }
})

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// Contact Form Submission
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const subject = document.getElementById("subject").value
  const message = document.getElementById("message").value

  // Create mailto link
  const mailtoLink = `mailto:jaysevakjay@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\n\nEmail: ${email}\n\nMessage:\n${message}`)}`

  // Open default email client
  window.location.href = mailtoLink

  // Reset form
  contactForm.reset()

  alert(
    "Opening your default email client to send the message. If it does not open, please copy your message and send it to jaysevakjay@gmail.com",
  )
})

// Smooth Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe all animated elements
document.querySelectorAll(".about-content p, .skill-category, .project-card, .info-item").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "all 0.6s ease"
  observer.observe(el)
})

// Add scroll event for parallax effect on hero section
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY
  const heroContent = document.querySelector(".hero-content")
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})
