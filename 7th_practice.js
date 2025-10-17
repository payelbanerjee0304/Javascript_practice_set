// Change the text color of the paragraph to blue
// document.body.style.backgroundColor = "blue";
let a = document.getElementsByClassName("navbar");
// document.body.firstElementChild.firstElementChild.style.color = "blue";
// console.log(b);
// document.getElementsByClassName("navbar")[0].firstElementChild.style.color =
//   "green";
// document.getElementsByClassName("navbar")[0].lastElementChild.style.color =
//   "green";
Array.from(document.getElementsByTagName("li")).forEach((element) => {
  element.style.backgroundColor = "cyan";
});
