let draggable = document.getElementById("dragme");
function makeOpaque() {
  draggable.style.opacity = "0.5";
}
function removeOpacity() {
  draggable.style.opacity = "1";
}
function addRedClass() {
  event.target = document.querySelectorAll(".box");
  event.target.classList.add("red"); //lets the user know that something is happening
}
function removeDefault() {
  event.preventDefault(); //prevents default behavior of element
}
function removeRedClass() {
  //lets user know that what they are trying to do is working
  event.target.classList.remove("red"); //always make sure the event handlers are applied to the right elements for logically intuitive function
}
function appendDraggable() {
  event.target.appendChild(draggable); //drops element in target element
}
