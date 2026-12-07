const btn = document.querySelector("#enterBtn");

btn.addEventListener("click", () => {
  const content = document.querySelector("#status");
  const heading = document.createElement("h1");

  heading.id = "status";
  heading.textContent = "Entered Metaverse";

  content.replaceWith(heading);
});