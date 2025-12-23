const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
  let newCard = document.createElement("div");
  newCard.className = "card";
  newCard.innerHTML ="<p>Hello</p>";
  // 1 - Random color for card
   newCard.style.backgroundColor = randomColor();
   
  // 2 - Set card text
  newCard.innerHTML ="<p>Hello</p>";
  // 3 - Set card footer
  let cardFooter = document.createElement("div");
  cardFooter.className = "card-footer";

  //  4 - Manage footer button
  let btnRemove = document.createElement("button");
  btnRemove.textContent = "Remove Card";
  btnRemove.addEventListener('click', ()=> {
    newCard.remove();
  })
  cardFooter.appendChild(btnRemove);
  newCard.appendChild(cardFooter);
  // 5 - Add card to containers
  let con = document.querySelector(".container");
  con.appendChild(newCard);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);

