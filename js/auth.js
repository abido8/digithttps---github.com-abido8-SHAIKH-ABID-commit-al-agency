
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Create or show message container
    let signupMessage = document.getElementById("signupMessage");
    if (!signupMessage) {
      signupMessage = document.createElement("p");
      signupMessage.id = "signupMessage";
      signupMessage.style.color = "#3b82f6";
      signupMessage.style.textAlign = "center";
      signupMessage.style.marginTop = "10px";
      signupForm.appendChild(signupMessage);
    }

    auth.createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        // Store user data in Firestore
        db.collection("users").doc(user.uid).set({
          name: name,
          email: email
        })
        .then(() => {
          signupMessage.innerText = "Signup successful! Redirecting...";
          signupMessage.style.color = "green";
          setTimeout(() => {
            window.location.href = "dashboard.html";
          }, 1000); // 1 seconds
        })
        .catch((err) => {
          console.error("Error saving user document:", err);
          signupMessage.innerText = "Signup failed. Please try again.";
          signupMessage.style.color = "red";
        });
      })
      .catch((error) => {
        signupMessage.innerText = error.message;
        signupMessage.style.color = "red";
      });
  });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let loginMessage = document.getElementById("loginMessage");
    if (!loginMessage) {
      loginMessage = document.createElement("p");
      loginMessage.id = "loginMessage";
      loginMessage.style.color = "#3b82f6";
      loginMessage.style.textAlign = "center";
      loginMessage.style.marginTop = "10px";
      loginForm.appendChild(loginMessage);
    }

    auth.signInWithEmailAndPassword(email, password)
      .then(() => {
        loginMessage.innerText = "Login successful! Redirecting...";
        loginMessage.style.color = "green";
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 2000);
      })
      .catch((error) => {
        loginMessage.innerText = error.message;
        loginMessage.style.color = "red";
      });
  });
}


const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", (e) => {
    e.preventDefault();

    auth.signOut().then(() => {
      window.location.href = "login.html";
    });
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const userNameDisplay = document.querySelector("#userName span");

  auth.onAuthStateChanged((user) => {
    if (user) {
      if (loginBtn) loginBtn.style.display = "none";
      if (logoutBtn) logoutBtn.style.display = "inline-block";

      if (userNameDisplay) {
        db.collection("users").doc(user.uid).get()
          .then((doc) => {
            if (doc.exists) {
              const username = doc.data().name || "User";
              userNameDisplay.innerText = "Hello, " + username;
            }
          })
          .catch((err) => console.error("Firestore error:", err));
      }

    } else {
      if (loginBtn) loginBtn.style.display = "inline-block";
      if (logoutBtn) logoutBtn.style.display = "none";

      const currentPage = window.location.pathname;
      if (!currentPage.includes("login.html") && !currentPage.includes("signup.html")) {
        window.location.href = "login.html";
      }
    }
  });
});