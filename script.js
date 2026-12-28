// Get ID of button
const btnNext = document.getElementById("next-screen");
let screen_one = document.querySelector(".screen-one");
let screen_two = document.querySelector(".screen-two");

// Get Id of choices
const html_choice = document.getElementById("html-choice");
const css_choice = document.getElementById("css-choice");
const javascript_choice = document.getElementById("javascript-choice");

// Error Message
let message = document.getElementById("error-message");

// Move to next screen
btnNext.addEventListener("click", function () {
  // Clear error messsage
  message.textContent = "";
  if (html_choice.checked || css_choice.checked || javascript_choice.checked) {
    screen_one.hidden = true;
    screen_two.hidden = false;
  } else {
    message.textContent = "Please select at least one option";
  }
});

// Move to previous screen
const btnPrevious = document.querySelector(".btn-previous");

btnPrevious.addEventListener("click", function () {
  screen_one.hidden = false;
  screen_two.hidden = true;
});
