console.log(document.body.firstChild.nodeName); //#text
console.log(document.body.firstElementChild.nodeName); //SPAN
console.log(document.getElementsByTagName("span")[0]);
let firstSpan = document.getElementById("firstSpan");
console.log(firstSpan.innerHTML); //Hello
console.log(firstSpan.outerHTML); //<span id="firstSpan">Hello</span>
// firstSpan.outerHTML = "<div>abc</div>";
console.log(document.body.textContent);
