document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Techy Typing Effect in Hero
  const typingEl = document.getElementById("typing-text");
  const roles = [
    "Engineering Student • Tech Builder",
    "Exploring Web & Systems Architecture",
    "Deploying Live via GitHub Actions",
    "Open-Source & Code Enthusiast"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typingEl) return;
    const currentText = roles[roleIndex];

    if (isDeleting) {
      typingEl.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === currentText.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    setTimeout(typeLoop, delay);
  }
  typeLoop();

  // 3. Mouse-Tracking Orange Spotlight Glow on Glass Cards
  const cards = document.querySelectorAll(".glass-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // 4. Discord Clickable Link + Auto-Copy Username
  const discordLink = document.getElementById("discord-link");
  const toast = document.getElementById("toast");

  if (discordLink && toast) {
    discordLink.addEventListener("click", async () => {
      const username = discordLink.getAttribute("data-username") || "rishabhsingh_17";
      try {
        await navigator.clipboard.writeText(username);
        toast.textContent = `Opening Discord • Copied @${username}`;
      } catch {
        toast.textContent = `Opening Discord • Username: @${username}`;
      }

      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 3000);
    });
  }
});