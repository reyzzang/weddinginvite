const WEDDING_DATE = "2026-06-15T18:00:00";

const GOOGLE_SHEET_ADMIN_LINK =
  "https://docs.google.com/spreadsheets/d/1UFcDAWUvS6VN6E7ViyBQe7zg2bdIPSvMN_L0WDhiC7I/edit?usp=sharing";

const RSVP_FORM_LINK =
  "https://docs.google.com/forms/d/e/1FAIpQLScjWEfEiPXYl2gEQiS6wnzUXtADEXgmWBshS-MsmkFYcpIH4Q/viewform?usp=header";

const LOCATION_LINK =
  "https://www.google.com/maps/place/Terrace+Gelati/@42.273682,42.7200396,16z/data=!4m6!3m5!1s0x405c8dc4fffb2947:0x8889fab8e0b1f3fc!8m2!3d42.27585!4d42.7239351!16s%2Fg%2F11h71b3xlg?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D";

const monthsEl = document.getElementById("months");
const weeksEl = document.getElementById("weeks");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const themeToggle = document.getElementById("themeToggle");
const rsvpBtn = document.getElementById("rsvpBtn");
const locationBtn = document.getElementById("locationBtn");
const langButtons = document.querySelectorAll(".lang-btn");

let currentLang = "ka";

function updateCountdown() {
  const now = new Date();
  const wedding = new Date(WEDDING_DATE);

  let diff = wedding - now;

  if (diff <= 0) {
    monthsEl.textContent = "0";
    weeksEl.textContent = "0";
    daysEl.textContent = "0";
    hoursEl.textContent = "0";
    minutesEl.textContent = "0";
    secondsEl.textContent = "0";
    return;
  }

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;
  const week = day * 7;
  const month = day * 30;

  const months = Math.floor(diff / month);
  diff %= month;

  const weeks = Math.floor(diff / week);
  diff %= week;

  const days = Math.floor(diff / day);
  diff %= day;

  const hours = Math.floor(diff / hour);
  diff %= hour;

  const minutes = Math.floor(diff / minute);
  diff %= minute;

  const seconds = Math.floor(diff / second);

  monthsEl.textContent = months;
  weeksEl.textContent = weeks;
  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-ka][data-en]").forEach((element) => {
    element.textContent = element.dataset[lang];
  });

  langButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "🌙" : "☀️";
});

rsvpBtn.addEventListener("click", () => {
  if (RSVP_FORM_LINK === "PASTE_GOOGLE_FORM_PUBLIC_LINK_HERE") {
    alert(
      currentLang === "ka"
        ? "ჯერ ჩასვი შენი Google Form-ის საჯარო ბმული script.js ფაილში."
        : "Please add your public Google Form link inside script.js first."
    );
    return;
  }

  window.open(RSVP_FORM_LINK, "_blank");
});

locationBtn.addEventListener("click", () => {
  if (LOCATION_LINK === "PASTE_GOOGLE_MAPS_LOCATION_LINK_HERE") {
    alert(
      currentLang === "ka"
        ? "ჯერ ჩასვი Google Maps-ის ლოკაციის ბმული script.js ფაილში."
        : "Please add your Google Maps location link inside script.js first."
    );
    return;
  }

  window.open(LOCATION_LINK, "_blank");
});

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.16,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});