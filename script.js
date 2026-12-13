document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const discordBtn = document.getElementById("copy-discord");
  const toast = document.getElementById("toast");

  if (discordBtn && toast) {
    discordBtn.addEventListener("click", async () => {
      const username = discordBtn.getAttribute("data-username") || "rishabhsingh_17";
      try {
        await navigator.clipboard.writeText(username);
        toast.textContent = `Discord username copied: ${username}`;
      } catch {
        toast.textContent = `Discord username: ${username}`;
      }

      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 2500);
    });
  }
});
