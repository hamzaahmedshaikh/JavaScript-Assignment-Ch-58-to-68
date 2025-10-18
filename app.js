var userName = prompt("Enter your Name");
var userAge = +prompt("Enter your Age");

var nameEl = document.getElementById("name");
var ageEl = document.getElementById("age");


nameEl.textContent = "Hello " + userName + "! You are " + userAge + " years old.";


if (userAge >= 18) {
  ageEl.textContent = "You are an adult.";
} else {
  ageEl.textContent = "You are a minor.";
}
