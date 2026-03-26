const contactForm = document.getElementById("contactForm");

if (contactForm) {

contactForm.addEventListener("submit", (e) => {

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const message = document.getElementById("message").value;

let formMessage = document.getElementById("formMessage");

if(!formMessage){
formMessage = document.createElement("p");
formMessage.id = "formMessage";
formMessage.style.textAlign = "center";
formMessage.style.marginTop = "10px";
contactForm.appendChild(formMessage);
}

db.collection("messages").add({

name: name,
email: email,
message: message,
date: new Date()

})
.then(() => {

formMessage.innerText = "Message sent successfully!";
formMessage.style.color = "green";

contactForm.reset();

setTimeout(() => {
formMessage.innerText = "";
}, 1000); // 1 second

})
.catch((error) => {

formMessage.innerText = error.message;
formMessage.style.color = "red";

setTimeout(() => {
formMessage.innerText = "";
}, 1000);

});

});

}