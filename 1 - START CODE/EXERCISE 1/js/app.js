let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
// YOUR CODE !!
container2.appendChild(container1.lastElementChild);

//  2- Remove item 4
// YOUR CODE !!
container2.removeChild(container2.firstElementChild);
   
// 3- Create a new item 10 and add it to container 3
// YOUR CODE !!
let item10 = document.createElement("div");
item10.textContent ="10";
item10.className ="item";
container3.appendChild(item10);
//  4- Set all items located in a blue container to red
// YOUR CODE !!
let conBlue = document.getElementsByClassName("containerBlue");
conBlue[0].style.color = 'red';
conBlue[1].style.color = 'red';
//or
// let conBlue = document.querySelectorAll(".containerBlue");
// conBlue.forEach(conBlue => {
//     conBlue.style.color = 'red';
// });
