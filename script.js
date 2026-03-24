let draggable = document.getElementById("dragme");

function makeOpaque() {
  draggable.style.opacity = "0.5";
}
function removeOpacity() {
  // event.preventDefault();
  draggable.style.opacity = "1";
}
