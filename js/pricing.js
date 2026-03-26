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