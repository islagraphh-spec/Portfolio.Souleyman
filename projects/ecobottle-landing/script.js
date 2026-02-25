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
      { threshold: 0.16 }
    );

    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }
}

const feedbackNode = document.getElementById("purchase-feedback");
const buyButtons = document.querySelectorAll("#buy-now-top, #buy-now-bottom");

if (feedbackNode && buyButtons.length > 0) {
  buyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      feedbackNode.textContent = "Achat fictif confirme. Merci ! (mode demo portfolio)";
    });
  });
}
