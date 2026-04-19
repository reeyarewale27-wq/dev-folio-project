let form = document.getElementById("contactForm");
form.addEventListener("submit",function(e) {
     e.preventDefault();
let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let message=document.getElementById("message").value.trim();

let nameError=document.getElementById("nameError");
let emailError=document.getElementById("emailError");
let messageError=document.getElementById("messageError");

nameError.textContext="";
emailError.textContext="";
messageError.textContext="";
let valid=true;
if(name===""){
    nameError.textContext="Name is required";
    valid=false;
}
let pattern=/.+@.+\..+/;
if(email===""){
    emailError.textContent="Email is required";
    valid=false;
} else if(!pattern.test(email)){
    emailError.textContent="Enter valid email";
    valid=false;
}
if(message===""){
    messageError.textContent="Message is required";
    valid=false;
}else if(message.length<10){
    emailError.textContent="Minimum 10 characters required";
    valid=false;
}
if(!valid){
    e.preventDefault();
}
else{
    console.log("Form submitted successfully!");
}
console.log("JS Connected");
});