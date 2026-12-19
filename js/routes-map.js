(function(){
var DATA=window.NMA_ROUTES;if(!DATA||!window.L)return;
var COL={natuur:'#3d8b5a',cultuur:'#c17f59',start:'#1a3c34'},LAB={natuur:'Natuur',cultuur:'Cultuur'};
var MAPS={};
function initRouteMap(mapId,ids){
  var map=L.map(mapId,{scrollWheelZoom:false,zoomSnap:0.25});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'}).addTo(map);
  var s=DATA.start;
  L.circleMarker([s[1],s[2]],{radius:11,color:'#fff',weight:3,fillColor:COL.start,fillOpacity:1}).addTo(map)
   .bindPopup('<strong>'+s[0]+'</strong><br><span class="tag tag-start">Startpunt</span><br>Hier haak je de Puck aan; elke route begint en eindigt hier.')
   .bindTooltip('Bograngen',{permanent:true,direction:'right',offset:[10,0]});
  var R={};
  DATA.routes.filter(function(r){return ids.indexOf(r.id)>-1;}).forEach(function(r){
    var lines=[r.line,r.line2].filter(Boolean).map(function(l){return L.polyline(l,{color:r.color,weight:4,opacity:0.85});});
    if(r.ferry)lines.push(L.polyline(r.ferry,{color:r.color,weight:3,opacity:0.85,dashArray:'6 8'}));
    var pop='<strong>Route '+r.id+': '+r.name+'</strong><br>~'+r.km+' km<br><a href="#route-'+r.id+'">Bekijk de route →</a>';
    lines.forEach(function(l){l.bindPopup(pop);});
    var pins=r.pts.map(function(p){return L.circleMarker([p[1],p[2]],{radius:6,color:'#fff',weight:2,fillColor:COL[p[3]],fillOpacity:1})
      .bindPopup('<strong>'+p[0]+'</strong><br><span class="tag tag-'+p[3]+'">'+LAB[p[3]]+'</span><small>Route '+r.id+'</small><br>'+p[4]);});
    R[r.id]={lines:lines,group:L.featureGroup(lines.concat(pins))};
  });
  var shown=[];
  function show(sel){
    var list=sel==='all'?ids:[+sel];
    shown.forEach(function(id){map.removeLayer(R[id].group);});shown=list;
    var b=L.latLngBounds([[s[1],s[2]],[s[1],s[2]]]);
    list.forEach(function(id){R[id].lines.forEach(function(l){l.setStyle({weight:list.length>1?4:6,opacity:list.length>1?0.8:0.95});});R[id].group.addTo(map);b.extend(R[id].group.getBounds());});
    map.fitBounds(b,{padding:[20,20]});
    document.querySelectorAll('.filter-row[data-map="'+mapId+'"] .route-filter').forEach(function(x){x.classList.toggle('active',x.getAttribute('data-route')===String(sel));});
  }
  document.querySelectorAll('.filter-row[data-map="'+mapId+'"] .route-filter').forEach(function(btn){btn.addEventListener('click',function(){show(btn.getAttribute('data-route'));});});
  ids.forEach(function(id){MAPS[id]={map:map,show:show,wrap:document.getElementById(mapId+'-wrap')};});
  show('all');
}
initRouteMap('map-1w',[1,2,3,4]);
initRouteMap('map-2w',[5,6,7]);
document.querySelectorAll('.route-show').forEach(function(btn){btn.addEventListener('click',function(){
  var m=MAPS[+btn.getAttribute('data-route')];if(!m)return;
  m.wrap.scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(function(){m.map.invalidateSize();m.show(btn.getAttribute('data-route'));},450);
});});
})();
