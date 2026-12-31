/* Sai Krapa Google login (Firebase Auth). Order/enquiry forms require login. */
(function () {
  var firebaseConfig = {
    apiKey: "AIzaSyBGvOCqa4E8gUOwdpbLADR4XFcOmcu1AuA",
    authDomain: "sai-krapa-enterprise.firebaseapp.com",
    projectId: "sai-krapa-enterprise",
    storageBucket: "sai-krapa-enterprise.firebasestorage.app",
    messagingSenderId: "127164424847",
    appId: "1:127164424847:web:bcb137086a2cc7a70346fa"
  };
  var ADMIN_EMAIL = "vedantt679@gmail.com";
  var isAdminPage = /admin\.html$/.test(location.pathname);
  var currentUser = null;
  var authReady = false;
  var pendingForm = null;

  var style = document.createElement("style");
  style.textContent =
    ".sk-auth-btn{position:fixed;top:14px;right:14px;z-index:9999;display:inline-flex;align-items:center;gap:8px;background:#fff;color:#17211b;border:1px solid #d8ddd8;border-radius:999px;padding:9px 16px;font:700 14px Inter,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.14)}" +
    ".sk-auth-btn img{width:22px;height:22px;border-radius:50%}" +
    ".sk-auth-btn .g{font-weight:900;color:#4285f4}" +
    ".sk-auth-overlay{position:fixed;inset:0;z-index:10000;background:rgba(16,27,22,.92);display:flex;align-items:center;justify-content:center;padding:20px}" +
    ".sk-auth-card{background:#fff;border-radius:20px;padding:34px 28px;max-width:380px;width:100%;text-align:center;font-family:Inter,Arial,sans-serif}" +
    ".sk-auth-card h2{margin:0 0 10px;font-size:24px}.sk-auth-card p{color:#667268;line-height:1.6}" +
    ".sk-auth-card button{width:100%;padding:14px;border:0;border-radius:12px;background:#184d36;color:#fff;font-weight:800;font-size:16px;cursor:pointer;margin-top:14px}";
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.className = "sk-auth-btn";
  btn.type = "button";
  btn.innerHTML = '<span class="g">G</span> Login with Google';
  document.body.appendChild(btn);

  function renderBtn() {
    if (currentUser) {
      var name = (currentUser.displayName || currentUser.email || "Account").split(" ")[0];
      btn.innerHTML =
        (currentUser.photoURL ? '<img src="' + currentUser.photoURL + '" alt="">' : '<span class="g">G</span>') +
        "<span>" + name + " · Logout</span>";
    } else {
      btn.innerHTML = '<span class="g">G</span> Login with Google';
    }
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  var authPromise = loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js")
    .then(function () { return loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"); })
    .then(function () {
      firebase.initializeApp(firebaseConfig);
      var auth = firebase.auth();
      auth.onAuthStateChanged(function (user) {
        currentUser = user;
        authReady = true;
        renderBtn();
        guardAdmin();
        if (user && pendingForm) {
          var f = pendingForm;
          pendingForm = null;
          attachUserToForm(f);
          f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
        }
      });
      return auth;
    });

  function signIn() {
    return authPromise.then(function (auth) {
      var provider = new firebase.auth.GoogleAuthProvider();
      return auth.signInWithPopup(provider);
    }).catch(function (err) {
      if (err && err.code !== "auth/popup-closed-by-user") {
        alert("Google login nahi ho paya. Dobara try karein.");
      }
      pendingForm = null;
    });
  }

  btn.addEventListener("click", function () {
    if (currentUser) {
      authPromise.then(function (auth) { return auth.signOut(); });
    } else {
      signIn();
    }
  });

  function attachUserToForm(form) {
    if (!currentUser) return;
    [["googleName", currentUser.displayName || ""], ["googleEmail", currentUser.email || ""], ["googleUid", currentUser.uid]].forEach(function (pair) {
      var input = form.querySelector('input[name="' + pair[0] + '"]');
      if (!input) {
        input = document.createElement("input");
        input.type = "hidden";
        input.name = pair[0];
        form.appendChild(input);
      }
      input.value = pair[1];
    });
    var nameField = form.querySelector('input[name="name"]');
    if (nameField && !nameField.value && currentUser.displayName) nameField.value = currentUser.displayName;
  }

  /* Require Google login before any order/enquiry form submits.
     Excludes chatbot form, billing invoice form and admin login form. */
  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || form.tagName !== "FORM") return;
    if (form.closest(".sk-assistant") || form.id === "invoiceForm" || form.id === "loginForm") return;
    if (!authReady) {
      event.preventDefault();
      event.stopImmediatePropagation();
      pendingForm = form;
      authPromise.then(function () { if (!currentUser) signIn(); });
      return;
    }
    if (!currentUser) {
      event.preventDefault();
      event.stopImmediatePropagation();
      pendingForm = form;
      alert("Order karne ke liye pehle Google se login karein.");
      signIn();
      return;
    }
    attachUserToForm(form);
  }, true);

  /* Add verified Google identity to Google Sheets order payloads. */
  var originalFetch = window.fetch;
  window.fetch = function (url, options) {
    try {
      if (currentUser && options && typeof options.body === "string" && String(url).indexOf("script.google.com") !== -1) {
        var data = JSON.parse(options.body);
        data.googleName = currentUser.displayName || "";
        data.googleEmail = currentUser.email || "";
        data.googleUid = currentUser.uid;
        if (data.goal) data.goal += " | Google: " + data.googleName + " <" + data.googleEmail + ">";
        if (data.notes) data.notes += " | Google: " + data.googleName + " <" + data.googleEmail + ">";
        options = Object.assign({}, options, { body: JSON.stringify(data) });
      }
    } catch (e) { /* leave request unchanged */ }
    return originalFetch.call(this, url, options);
  };

  function guardAdmin() {
    if (!isAdminPage || !authReady) return;
    var existing = document.querySelector(".sk-auth-overlay");
    if (currentUser && (currentUser.email || "").toLowerCase() === ADMIN_EMAIL) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;
    var overlay = document.createElement("div");
    overlay.className = "sk-auth-overlay";
    overlay.innerHTML =
      '<div class="sk-auth-card"><h2>Admin Login</h2>' +
      "<p>" + (currentUser ? "Ye account admin nahi hai. Sirf owner ka Google account chalega." : "Admin dashboard ke liye owner ke Google account se login karein.") + "</p>" +
      '<button type="button">Login with Google</button></div>';
    overlay.querySelector("button").addEventListener("click", function () {
      if (currentUser) {
        authPromise.then(function (auth) { return auth.signOut(); }).then(signIn);
      } else {
        signIn();
      }
    });
    document.body.appendChild(overlay);
  }

  window.SaiKrapaAuth = {
    getUser: function () { return currentUser; },
    signIn: signIn
  };
})();
