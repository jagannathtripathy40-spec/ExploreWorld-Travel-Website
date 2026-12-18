const form = document.getElementById("bookingForm");
const result = document.getElementById("result");

const dateInput = document.getElementById("date");

// Prevent past date selection
const today = new Date().toISOString().split("T")[0];
dateInput.min = today;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const destination = document.getElementById("destination").value;
    const date = dateInput.value;
    const people = document.getElementById("people").value;

    result.innerHTML =
    "Thank you " + name +
    "! Your trip to " + destination +
    " is requested for " + date +
    " for " + people + " people.";

    result.style.color = "green";

    form.reset();
    dateInput.min = today;
});