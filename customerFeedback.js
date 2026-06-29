// Customer feedback submission + rendering
// Stores feedback in localStorage so About page can read and display it.

(function () {
  const STORAGE_KEY = "alleyCustomerFeedback";

  function getFeedback() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function setFeedback(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "<")
      .replaceAll(">", ">")
      .replaceAll('"', """)
      .replaceAll("'", "&#039;");
  }

  // Submit from Contact page
  function initContactFeedbackForm() {
    const form = document.getElementById("feedbackForm");
    if (!form) return;

    const nameInput = form.querySelector("input[name='name']");
    const ratingInput = form.querySelector("select[name='rating']");
    const messageInput = form.querySelector("textarea[name='message']");
    const successEl = document.getElementById("feedbackSuccess");
    const errorEl = document.getElementById("feedbackError");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = (nameInput && nameInput.value ? nameInput.value.trim() : "").slice(0, 80);
      const rating = ratingInput && ratingInput.value ? Number(ratingInput.value) : NaN;
      const message = (messageInput && messageInput.value ? messageInput.value.trim() : "").slice(0, 800);

      if (!name || !Number.isFinite(rating) || !message) {
        if (errorEl) errorEl.style.display = "block";
        if (successEl) successEl.style.display = "none";
        return;
      }

      const next = [{ name, rating, message, createdAt: new Date().toISOString() }, ...getFeedback()];
      setFeedback(next);

      if (errorEl) errorEl.style.display = "none";
      if (successEl) successEl.style.display = "block";
      form.reset();

      // Optional: take them to About to see it.
      const redirect = form.getAttribute("data-redirect-about");
      if (redirect === "true") {
        setTimeout(() => {
          window.location.href = "about.html#customer-feedback";
        }, 650);
      }
    });
  }

  // Render into About page
  function initAboutFeedbackList() {
    const container = document.getElementById("customerFeedbackList");
    if (!container) return;

    const feedback = getFeedback();

    if (!feedback.length) {
      container.innerHTML = `
        <div class="empty-feedback">
          <p>No customer feedback yet.</p>
          <p style="opacity:.75">Be the first to leave a note in Contact.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = feedback
      .slice(0, 12)
      .map((f) => {
        const stars = "★".repeat(Math.max(0, Math.min(5, Math.round(f.rating))));
        const created = new Date(f.createdAt || Date.now()).toLocaleDateString();
        return `
          <article class="feedback-card">
            <div class="feedback-top">
              <strong class="feedback-name">${escapeHtml(f.name)}</strong>
              <span class="feedback-rating">${escapeHtml(stars)}</span>
            </div>
            <p class="feedback-message">${escapeHtml(f.message)}</p>
            <time class="feedback-time" datetime="${escapeHtml(f.createdAt || "")}">${escapeHtml(created)}</time>
          </article>
        `;
      })
      .join("");
  }

  function init() {
    initContactFeedbackForm();
    initAboutFeedbackList();
  }

  window.addEventListener("DOMContentLoaded", init);
})();

