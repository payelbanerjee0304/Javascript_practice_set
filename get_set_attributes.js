// let a = firstSpan.getAttribute("class");
// console.log(a); //firstSpanClass
// console.log(firstSpan.hasAttribute("class")); //true
// console.log(firstSpan.hasAttribute("style")); //false
// hiddenField.setAttribute("hidden", "true");
// hiddenField.setAttribute("hidden", "true payel");
// hiddenField.removeAttribute("hidden");
// console.log(newAttribute.dataset); //DOMStringMap {game: 'mario', gamer: 'payel'}
// console.log(newAttribute.dataset.game); //mario
// console.log(newAttribute.dataset.gamer); //payel

let add = document.getElementById("firstSpan");
add.innerHTML = add.innerHTML + "<h1>World</h1>"; //basic

//create element
let div = document.createElement("div");
div.innerHTML = "add on";
// add.appendChild(div);
// add.append(div);
// add.prepend(div);
// add.before(div);
// add.after(div);
add.replaceWith(div);
