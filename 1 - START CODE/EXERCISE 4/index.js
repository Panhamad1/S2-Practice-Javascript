// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;
let count = 3;
// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");


const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  hide(lostView);
  show(passwordView);
  instructionLabel.textContent = "Enter your code (You can try " + count + " times only !)";
}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  show(wonView);
}
function showLost() {
    // You can use this function to dispaly the Lost View
 hide(passwordView);
 show(lostView);
}

 
function handleCheck() {
     // Manage your logic when the button is pressed
  let getPass = passwordInput.value;
  
  if(getPass == 2359){
    showWin();
  }else if(getPass != 2359 && count > 1){
    --count;
    showLost();
  } else {
    hide(tryAgainButton);
    showLost();
  }
}

// MAIN   ---------------------------------------------------------

 