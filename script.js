const content = document.querySelector("#status");
const btn = document.querySelector("#enterBtn");

btn.addEventListener("click", () => {
  content.innerHTML = "<h1>Entered Metaverse</h1>";
});