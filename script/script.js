let liste=  ""
for (let num in SAE) {
let sae =SAE[num];
 liste += `<div class="saebloc" id="${num}">
<h1>${num}:${sae.titre}</h1>
<h2>${sae.compétences}</h2>
<a href="../pages/sae.html?sae=${num}" class="btn"> voir les SAE</a>
</div>`

}
document.querySelector(".liensae").innerHTML= liste;
