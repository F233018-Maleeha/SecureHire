/* ============================================================
   SecureHire — shared interactions
   Frontend-only prototype: "session" state below is stored in
   sessionStorage purely to connect the Home → Login → Jobs flow
   for this demo. It is NOT real authentication — that will be
   enforced server-side once the backend is built.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------- Login / signup tabs ---------- */
  const tabLogin = document.getElementById("tabLogin");
  const tabSignup = document.getElementById("tabSignup");
  const panelLogin = document.getElementById("panelLogin");
  const panelSignup = document.getElementById("panelSignup");

  function activateTab(tab) {
    const isLogin = tab === "login";
    tabLogin.setAttribute("aria-selected", String(isLogin));
    tabSignup.setAttribute("aria-selected", String(!isLogin));
    panelLogin.classList.toggle("is-active", isLogin);
    panelSignup.classList.toggle("is-active", !isLogin);
  }

  if (tabLogin && tabSignup) {
    tabLogin.addEventListener("click", () => activateTab("login"));
    tabSignup.addEventListener("click", () => activateTab("signup"));

    // Deep-link support: login.html?tab=signup
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "signup") activateTab("signup");
  }

  /* ---------- Show / hide password ---------- */
  document.querySelectorAll(".password-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const input = document.getElementById(btn.dataset.toggleFor);
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });

  /* ---------- Form validation helpers ---------- */
  function setError(inputEl, errorEl, message) {
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
    return !message;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showStatus(el, message, kind) {
    el.textContent = message;
    el.classList.remove("is-success", "is-error");
    el.classList.add("is-visible", kind === "success" ? "is-success" : "is-error");
  }

  function rememberSession(name, email) {
    try {
      sessionStorage.setItem(
        "secureHireUser",
        JSON.stringify({ name: name, email: email })
      );
    } catch (e) {
      /* sessionStorage unavailable — continue without persisted demo state */
    }
  }

  /* ---------- Login form ---------- */
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("loginEmail");
      const password = document.getElementById("loginPassword");
      const emailError = document.getElementById("loginEmailError");
      const passwordError = document.getElementById("loginPasswordError");
      const status = document.getElementById("loginStatus");

      const emailOk = setError(
        email, emailError,
        !email.value.trim() ? "Enter your email address."
          : !emailPattern.test(email.value.trim()) ? "Enter a valid email address."
          : ""
      );
      const passwordOk = setError(
        password, passwordError,
        !password.value ? "Enter your password."
          : password.value.length < 8 ? "Password must be at least 8 characters."
          : ""
      );

      if (!emailOk || !passwordOk) {
        showStatus(status, "Please fix the highlighted fields.", "error");
        return;
      }

      showStatus(status, "Signed in. Taking you to open roles…", "success");
      const name = email.value.split("@")[0];
      rememberSession(name, email.value.trim());
      setTimeout(function () {
        window.location.href = "jobs.html";
      }, 700);
    });
  }

  /* ---------- Signup form ---------- */
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("signupName");
      const email = document.getElementById("signupEmail");
      const password = document.getElementById("signupPassword");
      const confirm = document.getElementById("signupConfirm");
      const nameError = document.getElementById("signupNameError");
      const emailError = document.getElementById("signupEmailError");
      const passwordError = document.getElementById("signupPasswordError");
      const confirmError = document.getElementById("signupConfirmError");
      const status = document.getElementById("signupStatus");

      const nameOk = setError(name, nameError, !name.value.trim() ? "Enter your full name." : "");
      const emailOk = setError(
        email, emailError,
        !email.value.trim() ? "Enter your email address."
          : !emailPattern.test(email.value.trim()) ? "Enter a valid email address."
          : ""
      );
      const passwordOk = setError(
        password, passwordError,
        !password.value ? "Choose a password."
          : password.value.length < 8 ? "Use at least 8 characters."
          : ""
      );
      const confirmOk = setError(
        confirm, confirmError,
        !confirm.value ? "Confirm your password."
          : confirm.value !== password.value ? "Passwords don't match."
          : ""
      );

      if (!nameOk || !emailOk || !passwordOk || !confirmOk) {
        showStatus(status, "Please fix the highlighted fields.", "error");
        return;
      }

      showStatus(status, "Profile created. Taking you to open roles…", "success");
      rememberSession(name.value.trim(), email.value.trim());
      setTimeout(function () {
        window.location.href = "jobs.html";
      }, 700);
    });
  }

  /* ---------- Jobs page ---------- */
  const jobGrid = document.getElementById("jobGrid");
  if (jobGrid) {
    const jobs = [
      { id: 1, title: "Frontend Developer", company: "Systems Ltd", location: "Lahore", category: "Engineering", type: "Full-time", posted: "2 days ago",
        blurb: "Build and maintain the applicant-facing web app used by thousands of job seekers every week.",
        responsibilities: ["Implement responsive interfaces from design files", "Work closely with backend engineers on API contracts", "Write accessible, well-tested component code"] },
      { id: 2, title: "Customer Support Associate", company: "HR Manager Corp", location: "Karachi", category: "Operations", type: "Full-time", posted: "1 day ago",
        blurb: "Be the first point of contact for applicants and recruiters using the platform.",
        responsibilities: ["Respond to applicant queries over chat and email", "Escalate account issues to the trust and safety team", "Keep the help centre articles up to date"] },
      { id: 3, title: "Data Entry Operator", company: "Faisal Textiles", location: "Faisalabad", category: "Operations", type: "Part-time", posted: "4 days ago",
        blurb: "Support the HR team by maintaining accurate, up-to-date employee records.",
        responsibilities: ["Enter and verify records against source documents", "Flag inconsistent or missing data for review", "Follow data-handling procedures for sensitive records"] },
      { id: 4, title: "Graphic Designer", company: "Northline Studio", location: "Islamabad", category: "Design", type: "Contract", posted: "3 days ago",
        blurb: "Design marketing and product visuals for a small, senior design team.",
        responsibilities: ["Design social, web and print assets", "Maintain the visual brand system", "Present concepts to stakeholders for feedback"] },
      { id: 5, title: "Junior Accountant", company: "Multan Agro Traders", location: "Faisalabad", category: "Finance", type: "Full-time", posted: "6 days ago",
        blurb: "Support monthly close and vendor payments for a growing trading company.",
        responsibilities: ["Reconcile vendor and bank statements", "Prepare supporting schedules for monthly close", "Assist with annual audit requests"] },
      { id: 6, title: "Sales Executive", company: "Northline Studio", location: "Lahore", category: "Sales", type: "Full-time", posted: "1 week ago",
        blurb: "Own outbound outreach and close new client accounts across central Punjab.",
        responsibilities: ["Prospect and qualify new client leads", "Run product demos and negotiate terms", "Maintain accurate records in the CRM"] },
      { id: 7, title: "Network Administrator", company: "Systems Ltd", location: "Karachi", category: "Engineering", type: "Full-time", posted: "5 days ago",
        blurb: "Keep internal infrastructure secure, monitored and documented.",
        responsibilities: ["Maintain firewall, VPN and access policies", "Monitor uptime and respond to incidents", "Document network changes and access reviews"] },
      { id: 8, title: "Content Writer", company: "HR Manager Corp", location: "Remote", category: "Design", type: "Part-time", posted: "3 days ago",
        blurb: "Write clear, useful copy for the applicant-facing product and help centre.",
        responsibilities: ["Draft and edit product and help-centre copy", "Work with design on in-product messaging", "Keep a consistent voice across the site"] }
    ];

    const searchInput = document.getElementById("jobSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const locationFilter = document.getElementById("locationFilter");
    const resultsCount = document.getElementById("resultsCount");
    const emptyState = document.getElementById("emptyState");
    const clearFiltersBtn = document.getElementById("clearFilters");

    const pinIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>';
    const clockIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3" stroke-linecap="round"/></svg>';
    const bagIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
    const checkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l4 4L19 6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    function renderJobs(list) {
      jobGrid.innerHTML = list.map(function (job) {
        return (
          '<article class="job-card" data-id="' + job.id + '">' +
            '<div class="job-card-top">' +
              '<div><h3 class="job-title">' + job.title + '</h3><p class="job-company">' + job.company + '</p></div>' +
              '<span class="badge">' + checkIcon + 'Verified</span>' +
            '</div>' +
            '<div class="job-meta">' +
              '<span>' + pinIcon + job.location + '</span>' +
              '<span>' + bagIcon + job.type + '</span>' +
              '<span>' + clockIcon + 'Posted ' + job.posted + '</span>' +
            '</div>' +
            '<p class="job-blurb">' + job.blurb + '</p>' +
            '<div class="job-card-actions">' +
              '<button class="btn btn--outline btn--sm view-details" data-id="' + job.id + '">View details</button>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      resultsCount.textContent = list.length + (list.length === 1 ? " open role" : " open roles");
      emptyState.hidden = list.length !== 0;
      jobGrid.hidden = list.length === 0;
    }

    function applyFilters() {
      const q = searchInput.value.trim().toLowerCase();
      const category = categoryFilter.value;
      const location = locationFilter.value;

      const filtered = jobs.filter(function (job) {
        const matchesQuery = !q || job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q);
        const matchesCategory = !category || job.category === category;
        const matchesLocation = !location || job.location === location;
        return matchesQuery && matchesCategory && matchesLocation;
      });

      renderJobs(filtered);
    }

    searchInput.addEventListener("input", applyFilters);
    categoryFilter.addEventListener("change", applyFilters);
    locationFilter.addEventListener("change", applyFilters);
    clearFiltersBtn.addEventListener("click", function () {
      searchInput.value = "";
      categoryFilter.value = "";
      locationFilter.value = "";
      applyFilters();
      searchInput.focus();
    });

    renderJobs(jobs);

    /* ---------- Modal ---------- */
    const overlay = document.getElementById("modalOverlay");
    const modalTitle = document.getElementById("modalTitle");
    const modalCompany = document.getElementById("modalCompany");
    const modalMeta = document.getElementById("modalMeta");
    const modalBlurb = document.getElementById("modalBlurb");
    const modalResponsibilities = document.getElementById("modalResponsibilities");
    const modalApply = document.getElementById("modalApply");
    let lastFocusedEl = null;
    let activeJob = null;

    function openModal(job) {
      activeJob = job;
      modalTitle.textContent = job.title;
      modalCompany.textContent = job.company;
      modalMeta.innerHTML =
        '<span>' + pinIcon + job.location + '</span>' +
        '<span>' + bagIcon + job.type + '</span>' +
        '<span>' + clockIcon + 'Posted ' + job.posted + '</span>';
      modalBlurb.textContent = job.blurb;
      modalResponsibilities.innerHTML = job.responsibilities.map(function (r) { return "<li>" + r + "</li>"; }).join("");

      lastFocusedEl = document.activeElement;
      overlay.hidden = false;
      document.getElementById("modalClose").focus();
      document.addEventListener("keydown", onKeydown);
    }

    function closeModal() {
      overlay.hidden = true;
      document.removeEventListener("keydown", onKeydown);
      if (lastFocusedEl) lastFocusedEl.focus();
    }

    function onKeydown(e) {
      if (e.key === "Escape") closeModal();
    }

    jobGrid.addEventListener("click", function (e) {
      const btn = e.target.closest(".view-details");
      if (!btn) return;
      const job = jobs.find(function (j) { return j.id === Number(btn.dataset.id); });
      if (job) openModal(job);
    });

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalCancel").addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });

    /* ---------- Toast + apply flow ---------- */
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toastText");

    function showToast(message) {
      toastText.textContent = message;
      toast.classList.add("is-visible");
      window.clearTimeout(showToast._t);
      showToast._t = window.setTimeout(function () {
        toast.classList.remove("is-visible");
      }, 3200);
    }

    modalApply.addEventListener("click", function () {
      if (!activeJob) return;
      let user = null;
      try { user = JSON.parse(sessionStorage.getItem("secureHireUser") || "null"); } catch (e) {}

      closeModal();
      if (user) {
        showToast("Application submitted for " + activeJob.title + ". You can track its status from your dashboard once it's built.");
      } else {
        showToast("Create a profile to apply — taking you to log in.");
        setTimeout(function () { window.location.href = "login.html"; }, 1100);
      }
    });

    /* ---------- Signed-in state in header ---------- */
    let sessionUser = null;
    try { sessionUser = JSON.parse(sessionStorage.getItem("secureHireUser") || "null"); } catch (e) {}

    const navActions = document.getElementById("navActions");
    const navLoginItem = document.getElementById("navLoginItem");
    const pageGreeting = document.getElementById("pageGreeting");

    if (sessionUser && navActions) {
      navActions.innerHTML =
        '<span class="nav-user">Signed in as ' + sessionUser.name + '</span>' +
        '<button class="btn btn--sm btn--outline" id="logoutBtn">Log out</button>';
      if (navLoginItem) navLoginItem.querySelector("a").textContent = "Account";
      if (pageGreeting) pageGreeting.textContent = "Welcome back, " + sessionUser.name;

      document.getElementById("logoutBtn").addEventListener("click", function () {
        try { sessionStorage.removeItem("secureHireUser"); } catch (e) {}
        window.location.href = "index.html";
      });
    }
  }
})();
