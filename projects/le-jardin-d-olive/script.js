document.documentElement.classList.add("js");

const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const revealNodes = document.querySelectorAll("[data-reveal]");
if (revealNodes.length > 0) {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }
}

const reservationForm = document.getElementById("reservation-form");
const feedbackNode = document.getElementById("form-feedback");

function formatDateFr(dateValue) {
  if (!dateValue) {
    return "";
  }
  const date = new Date(`${dateValue}T00:00:00`);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

if (reservationForm && feedbackNode) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(reservationForm);
    const name = String(formData.get("name") || "").trim();
    const date = formatDateFr(String(formData.get("date") || ""));
    const time = String(formData.get("time") || "");
    const guests = String(formData.get("guests") || "");

    feedbackNode.textContent = `Merci ${name}, votre demande pour ${guests} personne(s) le ${date} a ${time} a bien ete envoyee.`;
    reservationForm.reset();
  });
}
