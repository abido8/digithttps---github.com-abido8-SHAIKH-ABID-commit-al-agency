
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




let index = 0;

const testimonials = document.querySelectorAll(".testimonial");

function showTestimonial(){

testimonials.forEach(t => t.classList.remove("active"));

testimonials[index].classList.add("active");

index++;

if(index >= testimonials.length){
index = 0;
}

}

setInterval(showTestimonial,3000);