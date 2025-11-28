// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Mobile nav me link click hone par menu band ho jaye
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
    }
  });
}


const playlist = [
  "/video/hero1.mp4",
  "/video/hero2.mp4"
];

const video = document.getElementById("heroVideo");
let index = 0;

// Start first video
video.src = playlist[index];
video.play();

// When video ends → play next video
video.addEventListener("ended", () => {
  index = (index + 1) % playlist.length;  // Loop 0 → 1 → 2 → 0
  video.src = playlist[index];
  video.play();
});



// Footer year auto set
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Simple form handling (sirf front-end alert)
const bookingForm = document.getElementById("bookingForm");
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwmGMwY01ICtGi4HfcBqt6hkXYbKlQgM__BFMjOgSvdQYEYaOVIk6uxec6z_rZ8w8Uj/exec"; // <-- yahan Apps Script web app URL paste karo

if (bookingForm) {
  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = bookingForm.name.value.trim();
    const phone = bookingForm.phone.value.trim();
    const service = bookingForm.service.value;
    const date = bookingForm.date.value;
    const message = bookingForm.message.value.trim();

    if (!name || !phone || !service) {
      alert("Please fill all required fields (Name, Mobile, Service).");
      return;
    }

    // Create payload
    const payload = {
      name,
      phone,
      service,
      date,
      message,
      source: "website-booking-form"
    };

    try {
      const res = await fetch(WEB_APP_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
          // Optional: add a secret token header for simple protection
          // "X-Form-Token": "YOUR_SECRET_TOKEN"
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.status === "success") {
        alert("Thank you, " + name + "! Your request has been recorded. We will contact you soon.");
        bookingForm.reset();
      } else {
        console.error("Server returned error:", data);
        alert("Kuch error hua. Please try again later.");
      }
    } catch (err) {
      console.error("Request failed:", err);
      alert("Network error. Please check your connection and try again.");
    }
  });
}
