const filterBtns = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.getAttribute("data-category");

    portfolioItems.forEach(item => {
      if(category === "all" || item.getAttribute("data-category") === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

auth.onAuthStateChanged(user => {
  const userNameDisplay = document.querySelector("#userName span");
  if(user && userNameDisplay) {
    db.collection("users").doc(user.uid).get()
      .then(doc => {
        if(doc.exists) {
          userNameDisplay.innerText = "Hello, " + doc.data().name;
        }
      });
  }
});