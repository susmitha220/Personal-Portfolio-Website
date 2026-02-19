// Typing Animation
const words=["Computer Science Student","Python Developer","Web Enthusiast"];
let i=0,j=0,currentWord="",isDeleting=false;
const typingElement=document.getElementById("typing");

function type(){
if(i<words.length){
currentWord=words[i];
if(!isDeleting){
typingElement.textContent=currentWord.slice(0,++j);
if(j===currentWord.length){
isDeleting=true;
setTimeout(type,800);
return;
}
}else{
typingElement.textContent=currentWord.slice(0,--j);
if(j===0){
isDeleting=false;
i=(i+1)%words.length;
}
}
}
setTimeout(type,isDeleting?60:120);
}
if(typingElement) type();

// Reveal on Scroll
function reveal(){
document.querySelectorAll(".reveal").forEach(el=>{
const top=el.getBoundingClientRect().top;
if(top<window.innerHeight-100){
el.classList.add("active");
}
});
}
window.addEventListener("scroll",reveal);
reveal();

// Mobile Menu
const toggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
if(toggle){
toggle.addEventListener("click",()=>{
navLinks.classList.toggle("active");
});
}

// Contact Form Animation
const form=document.getElementById("contactForm");
if(form){
form.addEventListener("submit",function(e){
e.preventDefault();
const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const message=document.getElementById("message").value.trim();
const output=document.getElementById("formMessage");

if(name && email && message){
output.textContent="Message Sent Successfully!";
output.style.color="#ffdd57";
output.style.animation="fadeSuccess 1s ease";
form.reset();
}else{
output.textContent="Please fill all fields.";
output.style.color="red";
}
});
}