/* Sai Krapa orders database (Firebase Firestore) */
(function () {
  var firebaseConfig = {
    apiKey: "AIzaSyBGvOCqa4E8gUOwdpbLADR4XFcOmcu1AuA",
    authDomain: "sai-krapa-enterprise.firebaseapp.com",
    projectId: "sai-krapa-enterprise",
    storageBucket: "sai-krapa-enterprise.firebasestorage.app",
    messagingSenderId: "127164424847",
    appId: "1:127164424847:web:bcb137086a2cc7a70346fa"
  };
  function load(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  var ready = load("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js")
    .then(function () { return load("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"); })
    .then(function () { return load("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"); })
    .then(function () {
      if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
      return { db: firebase.firestore(), auth: firebase.auth() };
    });

  window.SaiKrapaOrders = {
    save: function (order) {
      return ready.then(function (fb) {
        order.status = "Pending";
        order.createdAt = firebase.firestore.FieldValue.serverTimestamp();
        return fb.db.collection("orders").add(order);
      });
    },
    adminLogin: function () {
      return ready.then(function (fb) {
        return fb.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
      });
    },
    onAdmin: function (cb) {
      return ready.then(function (fb) {
        fb.auth.onAuthStateChanged(function (user) { cb(user, fb); });
      });
    },
    list: function (fb, cb) {
      return fb.db.collection("orders").orderBy("createdAt", "desc").limit(100)
        .onSnapshot(function (snap) {
          var rows = [];
          snap.forEach(function (doc) { var d = doc.data(); d.id = doc.id; rows.push(d); });
          cb(rows);
        }, function (err) { cb(null, err); });
    },
    setStatus: function (fb, id, status) {
      return fb.db.collection("orders").doc(id).update({ status: status });
    }
  };
})();
