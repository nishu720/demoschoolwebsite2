const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = encodeURIComponent("Website enquiry from " + data.get("name"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\n" +
    "Email: " + data.get("email") + "\n" +
    "Phone: " + (data.get("phone") || "Not provided") + "\n\n" +
    "Message:\n" + data.get("message")
  );
  document.getElementById("formMessage").textContent =
    "Your email application should open with the enquiry prepared. This demo does not store or send your data to a school server.";
  window.location.href = "mailto:info@vcskrn.org?subject=" + subject + "&body=" + body;
});
