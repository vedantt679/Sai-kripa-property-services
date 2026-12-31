/* Sai Krapa Cloud Kitchen mobile OTP login (Firebase Phone Auth) */
(function () {
  var firebaseConfig = {
    apiKey: "AIzaSyBGvOCqa4E8gUOwdpbLADR4XFcOmcu1AuA",
    authDomain: "sai-krapa-enterprise.firebaseapp.com",
    projectId: "sai-krapa-enterprise",
    storageBucket: "sai-krapa-enterprise.firebasestorage.app",
    messagingSenderId: "127164424847",
    appId: "1:127164424847:web:bcb137086a2cc7a70346fa"
  };
  var currentUser = null;
  var confirmation = null;
  var pendingForm = null;
  var recaptcha = null;

  var style = document.createElement("style");
  style.textContent =
    ".sk-otp-btn{position:fixed;top:14px;right:14px;z-index:9998;background:#184d36;color:#fff;border:0;border-radius:999px;padding:10px 18px;font:700 14px Inter,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.18)}" +
    ".sk-otp-overlay{position:fixed;inset:0;z-index:10001;background:rgba(16,27,22,.72);display:none;align-items:center;justify-content:center;padding:18px}" +
    ".sk-otp-card{background:#fff;border-radius:20px;padding:28px 24px;max-width:380px;width:100%;font-family:Inter,Arial,sans-serif}" +
    ".sk-otp-card h2{margin:0 0 8px;font-size:23px}.sk-otp-card p{color:#667268;line-height:1.55;margin:0 0 14px}" +
    ".sk-otp-card input{width:100%;box-sizing:border-box;padding:14px;border:1px solid #d8ddd8;border-radius:12px;font-size:17px;margin-bottom:12px}" +
    ".sk-otp-card button{width:100%;padding:14px;border:0;border-radius:12px;background:#184d36;color:#fff;font-weight:800;font-size:16px;cursor:pointer}" +
    ".sk-otp-card .ghost{background:#eef3ee;color:#184d36;margin-top:10px}" +
    ".sk-otp-status{font-size:14px;color:#b3261e;min-height:20px;margin-top:10px}";
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.className = "sk-otp-btn";
  btn.type = "button";
  btn.textContent = "Login";
  document.body.appendChild(btn);

  var overlay = document.createElement("div");
  overlay.className = "sk-otp-overlay";
  overlay.innerHTML =
    '<div class="sk-otp-card"><h2>Mobile Login</h2>' +
    "<p>Order karne ke liye mobile number par OTP se login karein.</p>" +
    '<div id="skOtpStep1"><input id="skOtpPhone" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number">' +
    '<button id="skOtpSend" type="button">OTP bhejo</button></div>' +
    '<div id="skOtpStep2" style="display:none"><input id="skOtpCode" type="tel" inputmode="numeric" maxlength="6" placeholder="6-digit OTP">' +
    '<button id="skOtpVerify" type="button">Verify karke login karo</button></div>' +
    '<div id="skOtpRecaptcha"></div>' +
    '<button class="ghost" id="skOtpClose" type="button">Band karo</button>' +
    '<div class="sk-otp-status" id="skOtpStatus"></div></div>';
  document.body.appendChild(overlay);

  function status(msg) { document.getElementById("skOtpStatus").textContent = msg || ""; }
  function openModal() { overlay.style.display = "flex"; status(""); }
  function closeModal() { overlay.style.display = "none"; pendingForm = null; }
  document.getElementById("skOtpClose").addEventListener("click", closeModal);
  btn.addEventListener("click", function () {
    if (currentUser) {
      if (confirm("Logout karein?")) authPromise.then(function (a) { return a.signOut(); });
    } else openModal();
  });

  function load(src) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[src="' + src + '"]')) { resolve(); return; }
      var s = document.createElement("script");
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  var authPromise = load("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js")
    .then(function () { return load("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"); })
    .then(function () { return load("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"); })
    .then(function () {
      if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
      var auth = firebase.auth();
      auth.onAuthStateChanged(function (user) {
        currentUser = user && user.phoneNumber ? user : null;
        btn.textContent = currentUser ? currentUser.phoneNumber.replace("+91", "") + " · Logout" : "Login";
        if (currentUser) {
          var phoneField = document.getElementById("cartCustomerPhone");
          if (phoneField && !phoneField.value) phoneField.value = currentUser.phoneNumber.replace("+91", "");
          try {
            firebase.firestore().collection("users").doc(currentUser.uid).set({
              phone: currentUser.phoneNumber,
              lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
          } catch (e) { /* ignore */ }
        }
      });
      return auth;
    });

  document.getElementById("skOtpSend").addEventListener("click", function () {
    var phone = document.getElementById("skOtpPhone").value.trim();
    if (!/^[6-9][0-9]{9}$/.test(phone)) { status("Sahi 10-digit mobile number dalo."); return; }
    status("OTP bheja ja raha hai...");
    authPromise.then(function (auth) {
      if (!recaptcha) {
        recaptcha = new firebase.auth.RecaptchaVerifier("skOtpRecaptcha", { size: "invisible" });
      }
      return auth.signInWithPhoneNumber("+91" + phone, recaptcha);
    }).then(function (result) {
      confirmation = result;
      document.getElementById("skOtpStep1").style.display = "none";
      document.getElementById("skOtpStep2").style.display = "block";
      status("OTP bhej diya hai. SMS check karo.");
    }).catch(function (err) {
      status("OTP nahi gaya: " + (err && err.message ? err.message : "dobara try karo"));
      if (recaptcha) { try { recaptcha.clear(); } catch (e) {} recaptcha = null; }
    });
  });

  document.getElementById("skOtpVerify").addEventListener("click", function () {
    var code = document.getElementById("skOtpCode").value.trim();
    if (!/^[0-9]{6}$/.test(code)) { status("6-digit OTP dalo."); return; }
    if (!confirmation) { status("Pehle OTP bhejo."); return; }
    status("Verify ho raha hai...");
    confirmation.confirm(code).then(function () {
      overlay.style.display = "none";
      document.getElementById("skOtpStep1").style.display = "block";
      document.getElementById("skOtpStep2").style.display = "none";
      if (pendingForm) {
        var f = pendingForm; pendingForm = null;
        setTimeout(function () { f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true })); }, 400);
      }
    }).catch(function () { status("OTP galat hai, dobara check karo."); });
  });

  /* Mandatory login before cloud kitchen order submits */
  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || form.id !== "cartCheckout") return;
    if (!currentUser) {
      event.preventDefault();
      event.stopImmediatePropagation();
      pendingForm = form;
      openModal();
    }
  }, true);
})();
