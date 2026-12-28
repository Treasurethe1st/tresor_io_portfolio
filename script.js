
// ==================================
// MOBILE NAVIGATION
// ==================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");

      menuToggle.textContent = "☰";
    });
  });
}


// ==================================
// DARK AND LIGHT MODE
// ==================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeColor = document.querySelector(
  'meta[name="theme-color"]'
);


// Apply the selected theme
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  if (themeIcon) {
    themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  }

  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  if (themeColor) {
    themeColor.setAttribute(
      "content",
      theme === "dark" ? "#0b0b0d" : "#f5f5f5"
    );
  }
}


// Load previously saved theme
let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("tresor-theme") || "dark";
} catch (error) {
  savedTheme = "dark";
}

// Start with saved theme, or dark mode
applyTheme(savedTheme === "light" ? "light" : "dark");


// Switch theme when button is clicked
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;

    const newTheme =
      currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    // Remember visitor's choice
    try {
      localStorage.setItem("tresor-theme", newTheme);
    } catch (error) {
      // Theme still works if browser storage is unavailable
    }
  });
}


// ==================================
// PROFILE PHOTO PREVIEW
// ==================================

const photoInput = document.getElementById("photoInput");
const profileImage = document.getElementById("profileImage");

if (photoInput && profileImage) {
  photoInput.addEventListener("change", (event) => {
    const file = event.target.files &&
                 event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      photoInput.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      profileImage.src = reader.result;
      profileImage.alt = "Selected profile photo";
    };

    reader.readAsDataURL(file);
  });
}
