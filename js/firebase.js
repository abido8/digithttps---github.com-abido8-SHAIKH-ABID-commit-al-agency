
const firebaseConfig = {
  apiKey: "AIzaSyASF7uVVPXlNimw5g0fkgkDXk4_0_LKWc8",
  authDomain: "digital-agency-35882.firebaseapp.com",
  projectId: "digital-agency-35882",
  storageBucket: "digital-agency-35882.firebasestorage.app",
  messagingSenderId: "183758790111",
  appId: "1:183758790111:web:a38821fc6b8269f1f4786a",
  measurementId: "G-T43G78E9YC"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
  .then(() => {
    console.log("Auth persistence set to LOCAL");
  })
  .catch((error) => {
    console.error("Error setting auth persistence:", error);
  });