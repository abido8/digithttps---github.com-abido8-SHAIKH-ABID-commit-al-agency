
auth.onAuthStateChanged((user)=>{

if(user){

db.collection("users").doc(user.uid).get().then((doc)=>{

if(doc.exists){

const data = doc.data();

const welcomeText = document.getElementById("welcomeText");

if(welcomeText){
welcomeText.innerText = "Welcome " + data.name ;
}

}

});

}else{

// if not logged in redirect
window.location.href = "login.html";

}

});



// COUNTER ANIMATION

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

counter.innerText = "0";

const updateCounter = () => {

const target = +counter.getAttribute("data-target");
const c = +counter.innerText;

const increment = target / 100;

if(c < target){

counter.innerText = `${Math.ceil(c + increment)}`;

setTimeout(updateCounter,20);

}else{

counter.innerText = target;

}

};

updateCounter();

});