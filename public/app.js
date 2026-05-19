const menuBtn = document.querySelector("#menuBtn");
const navLinks = document.querySelector("#navLinks");
const form = document.querySelector("#bookingForm");
const toast = document.querySelector("#toast");
const carousel = document.querySelector("#storeCarousel");

function showToast(message, state = "success") {
  toast.textContent = message;
  toast.dataset.state = state;
  toast.style.display = "block";
}

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("is-open"));
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitButton = form.querySelector('button[type="submit"]');
  const payload = Object.fromEntries(new FormData(form));

  submitButton.disabled = true;
  submitButton.textContent = "提交中...";

  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    showToast(result.message);
    form.reset();
  } catch (error) {
    showToast(error.message || "预约提交失败，请稍后重试。", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "提交预约";
  }
});

if (carousel) {
  const track = carousel.querySelector(".carousel-track");
  const slides = [...carousel.querySelectorAll(".carousel-slide")];
  const dots = [...carousel.querySelectorAll(".carousel-dot")];
  const previous = carousel.querySelector(".prev");
  const next = carousel.querySelector(".next");
  let activeIndex = 0;

  function updateCarousel(index) {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === activeIndex);
    });
  }

  previous.addEventListener("click", () => updateCarousel(activeIndex - 1));
  next.addEventListener("click", () => updateCarousel(activeIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => updateCarousel(index));
  });
}
