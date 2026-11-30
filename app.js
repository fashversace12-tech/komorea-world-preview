const islands = [
  {name:"Grande Comore",country:"Union des Comores",flag:"🇰🇲",coords:[-11.70,43.25],description:"Volcan Karthala et littoral de Ngazidja"},
  {name:"Anjouan",country:"Union des Comores",flag:"🇰🇲",coords:[-12.22,44.44],description:"Montagnes, forêts et villages d’Anjouan"},
  {name:"Mohéli",country:"Union des Comores",flag:"🇰🇲",coords:[-12.30,43.74],description:"Parc national et biodiversité marine"},
  {name:"Mayotte",country:"Mayotte",flag:"🇾🇹",coords:[-12.83,45.17],description:"Lagon, récifs et paysages de Maoré"}
];
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.getElementById("mainNav");
document.getElementById("menuToggle").addEventListener("click",()=>menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("open")));
document.querySelectorAll("[data-island]").forEach(button=>button.addEventListener("click",()=>{
  const island=islands.find(item=>item.name===button.dataset.island);
  if(window.islandMap && island){window.islandMap.setView(island.coords,8,{animate:true});window.islandMap.eachLayer(layer=>{if(layer.getPopup)layer.closePopup()});}
  document.getElementById("explore").scrollIntoView({behavior:"smooth"});
}));
document.getElementById("languageButton").addEventListener("click",()=>alert("Les versions française, anglaise, arabe et shikomori seront intégrées progressivement."));
if(window.L){
  const map=L.map("map",{scrollWheelZoom:false}).setView([-12.15,44.25],6);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  islands.forEach(island=>{
    L.circleMarker(island.coords,{radius:8,color:"#fff",weight:2,fillColor:"#166534",fillOpacity:1}).addTo(map)
      .bindPopup(`<strong>${island.flag} ${island.name}</strong><br>${island.description}<br><small>${island.country}</small>`);
  });
  window.islandMap=map;
  setTimeout(()=>map.invalidateSize(),300);
}else{
  document.getElementById("map").innerHTML='<div style="padding:24px;font:14px sans-serif">La carte nécessite une connexion Internet pour charger ses données cartographiques.</div>';
}
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
