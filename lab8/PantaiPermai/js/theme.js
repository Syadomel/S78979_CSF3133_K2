/* 1. Display the current year automatically in the footer. */
const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* 2. Bootstrap form validation and success message. */
const bookingForm = document.getElementById("bookingForm");
const successAlert = document.getElementById("successAlert");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!bookingForm.checkValidity()) {
      bookingForm.classList.add("was-validated");
      successAlert.classList.add("d-none");
      return;
    }

    bookingForm.classList.add("was-validated");
    successAlert.classList.remove("d-none");
    bookingForm.reset();
    bookingForm.classList.remove("was-validated");
    successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* 3. Close the mobile navigation menu after a navigation link is selected. */
const navbarMenu = document.getElementById("mainNavbar");
const navigationLinks = document.querySelectorAll("#mainNavbar .nav-link");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (window.innerWidth < 992 && navbarMenu.classList.contains("show")) {
      const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
      menu.hide();
    }
  });
});

/* 4. Highlight the navigation link for the section currently on screen. */
const pageSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('.resort-navbar .nav-link[href^="#"]');

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  pageSections.forEach(function (section) {
    sectionObserver.observe(section);
  });
}

/* 5. Prevent selecting a check-in date in the past. */
const checkInInput = document.getElementById("checkIn");

if (checkInInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];

  checkInInput.min = localToday;
}
