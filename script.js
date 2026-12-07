const btn=document.querySelector("#enterBtn");

btn.addEventListener("click",()=>{
	const content=document.querySelector("#status");
	const h1=document.createElement("h1");
	h1.id="status";
	h1.textContent="Entered Metaverse";
	content.replaceWith(h1);
	
});
