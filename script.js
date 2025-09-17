// Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
};

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Fade-up animation on scroll
const fadeElems = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        observer.unobserve(entry.target); // Run once
      }
    });
  },
  { threshold: 0.2 }
);

fadeElems.forEach((el) => {
  observer.observe(el);
});

const form = document.getElementById("contactForm");
const statusTxt = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop redirect

  statusTxt.style.color = "blue";
  statusTxt.textContent = "⏳ Sending message...";

  const data = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  try {
    const response = await fetch(form.action, {
      method: form.method,
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      statusTxt.style.color = "green";
      statusTxt.textContent = "✅ Message sent successfully!";
      form.reset();
    } else {
      statusTxt.style.color = "red";
      statusTxt.textContent = "❌ Oops! Something went wrong.";
    }
  } catch (error) {
    statusTxt.style.color = "red";
    statusTxt.textContent = "⚠️ Network error. Please try again.";
  }
});