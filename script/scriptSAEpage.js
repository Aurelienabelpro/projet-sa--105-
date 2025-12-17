/*function boucle(chemin) {/*

let result = "<h3>";
for (let ac in chemin){
    result+="<a  class= 'ac'href='#' target='_blank'>"+ac+"-"+chemin[ac]+"</a><br>";
}
    return result +="</h3>";
}
document.querySelector(".hautepages").innerHTML = "<div class='hautpages' id='" + sae + "'><h1>" + sae + " : " + SAE[sae].titre + "</h1></div>" + "<div class='compet/descrip' id='" + sae + "'><h2 class='compet'>" + SAE[sae].compétences + "</h2><h2 class='descrip'>" + SAE[sae].description + "</div>";
document.querySelector(".ac").innerHTML = "<div class='ac' id='" + sae + "'>" + boucle(SAE[sae].AC) + "</div>";
function cercle(ligne){
    let cables= "<div>"
for (let ressources in ligne){
    cables+="<div class='ressources'>"+ressources+"-"+ligne[ressources]+"</div>";

}
return cables+="</div>";
}
document.querySelector(".ressources").innerHTML="<div class='ressources' id=' "+sae+"'>"+ cercle(SAE[sae].ressources)+"</div>";*/
let accontent = "";
let rescontenue = "";
for (let ac in SAE[sae].AC) {
    accontent += "<a class='ac' href='../justif/" + sae + ".pdf'target='_blank'>" + ac + "-" + SAE[sae].AC[ac] + "</a><br>";
}
for (let res in SAE[sae].ressources) {
    rescontenue += res + "-" + SAE[sae].ressources[res] + "<br>";
}
let contenu = `<div class='hautpages'>
    <h1>${sae}:${SAE[sae].titre}</h1>
    <h2 class="compet">${SAE[sae].compétences}</h2>
    <p class="descrip">${SAE[sae].description}</p>  
    <p class="ac">${accontent}</p>
    <p class="ressources">${rescontenue}</p>
</div>
`;
document.querySelector("main").innerHTML= contenu;
