// CMPM 121 Smelly Code Activity

// This variable keeps track of the counter
let counter = 0;

// These constants are for button IDs and heading text
const increaseID = "increment",
  counterID = "counter",
  headerID = "CMPM 121 Project";

function setup() {
  // Create the HTML for the counter
  document.body.innerHTML = `
    <h1>${headerID}</h1>
    <p>Counter: <span id="${counterID}">0</span></p>
    <button id="${increaseID}">Click Me!</button>
    <button id="dec">Decrement</button>
    <button id="reset">Reset</button>
  `;
  //getting elements
  const buttonIncrement = document.getElementById(increaseID);
  const buttonDecrement = document.getElementById("dec");
  const buttonReset = document.getElementById("reset");
  const ctr = document.getElementById(counterID);

  // Check if any element is missing, then exit the function
  if (!buttonIncrement || !buttonDecrement || !buttonReset || !ctr) return;

  // Add click event to the increment button
  buttonIncrement.addEventListener("click", () => {
    counter++;
    updateCounter(ctr);
  });

  // Add click event to the decrement button
  buttonDecrement.addEventListener("click", () => {
    counter--;
    updateCounter(ctr);
  });

  // Add click event to the reset button
  buttonReset.addEventListener("click", () => {
    counter = 0;
    updateCounter(ctr);
  });
}

function updateCounter(ctr: HTMLSpanElement) {
  ctr.innerHTML = `${counter}`;
  document.title = "Clicked " + counter;
  document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
}

function start() {
  setup();
}
start();
