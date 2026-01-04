const API_BASE = "http://localhost:5000";

/* ------------------ UTILS ------------------ */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showMessage(el, text, success = false) {
  if (!el) return;
  el.textContent = text;
  el.style.display = "block";
  el.style.color = success ? "green" : "red";
}

/* ------------------ BOOKING PAGE ------------------ */
function initBookingPage() {
  const form = document.getElementById("bookingForm");
  const msg = document.getElementById("bookingMsg");
  const destInput = document.getElementById("dest");

  if (!form) return;

  const nameEl = document.getElementById("fullName");
  const emailEl = document.getElementById("email");
  const phoneEl = document.getElementById("phone");
  const peopleEl = document.getElementById("people");
  const startEl = document.getElementById("start");
  const endEl = document.getElementById("end");
  const notesEl = document.getElementById("notes");

  // Prefill destination (query or localStorage)
  const params = new URLSearchParams(window.location.search);
  const destParam = params.get("dest");
  const savedDest = localStorage.getItem("selectedDestination");

  if (destInput) {
    if (destParam) destInput.value = decodeURIComponent(destParam);
    else if (savedDest) destInput.value = savedDest;
  }

  // Input restrictions
  nameEl?.addEventListener("input", () => {
    nameEl.value = nameEl.value.replace(/[^a-zA-Z\s]/g, "");
  });

  phoneEl?.addEventListener("input", () => {
    phoneEl.value = phoneEl.value.replace(/\D/g, "").slice(0, 10);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.style.display = "none";

    const payload = {
      fullName: nameEl?.value.trim(),
      email: emailEl?.value.trim(),
      phone: phoneEl?.value.trim(),
      people: Number(peopleEl?.value),
      dest: destInput?.value.trim(),
      start: startEl?.value,
      end: endEl?.value,
      notes: notesEl?.value.trim()
    };

    if (
      !payload.fullName ||
      !validateEmail(payload.email) ||
      payload.phone.length !== 10 ||
      payload.people < 1 ||
      !payload.dest ||
      !payload.start ||
      !payload.end ||
      payload.start > payload.end
    ) {
      showMessage(msg, "Please fix the errors above.", false);
      return;
    }

    try {
      const res = await fetch(API_BASE + "/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error();

      showMessage(
        msg,
        "✅ Inquiry submitted successfully! Our team will contact you soon.",
        true
      );
      form.reset();
      localStorage.removeItem("selectedDestination");
    } catch (err) {
      console.error(err);
      showMessage(msg, "❌ Could not submit. Please try again later.", false);
    }
  });
}

/* ------------------ LOGIN PAGE ------------------ */
async function loginUser() {
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(API_BASE + "/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Login failed");
      return;
    }

    // ✅ Save logged-in user (Code-1 feature)
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: email,
        name: email.split("@")[0]
      })
    );

    // ✅ Redirect to home
    window.location.href = "index.html";

  } catch (err) {
    console.error(err);
    alert("Server error. Please try again.");
  }
}

/* ------------------ AUTH / NAVBAR ------------------ */
function initAuthUI() {
  const loginLink = document.getElementById("loginLink");
  const navUser = document.getElementById("navUser");
  const userNameEl = document.getElementById("userName");
  const dropdown = document.getElementById("userDropdown");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!loginLink || !navUser || !userNameEl) return;

  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    loginLink.style.display = "none";
    navUser.style.display = "flex";
    userNameEl.textContent = user.name || "User";
  } else {
    loginLink.style.display = "inline-block";
    navUser.style.display = "none";
  }

  // Toggle dropdown (safe)
  if (dropdown) {
    userNameEl.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", () => {
      dropdown.style.display = "none";
    });
  }

  // Logout
  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "login.html";
  });
}

/* ------------------ INIT ------------------ */
document.addEventListener("DOMContentLoaded", () => {

  // Booking page
  initBookingPage();

  // Login page
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      loginUser();
    });
  }

  // Navbar auth
  initAuthUI();

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
