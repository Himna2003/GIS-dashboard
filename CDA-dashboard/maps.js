const map = L.map('map', {
  center: [33.6844, 73.0479],
  maxZoom: 50,
  zoom: 12,
  zoomControl: false
});
L.control.zoom({ position: 'bottomright' }).addTo(map);
const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 50, attribution: '&copy; OpenStreetMap'
});
const googleSat = L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
    maxZoom: 50, attribution: '&copy; Google Satellite'
});
const googleHybrid = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
    maxZoom: 50, attribution: '&copy; Google Hybrid'
});

const esriSat = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    { maxZoom:50, attribution: '&copy; Esri Satellite' }
).addTo(map);

const baseMaps = {
    "OpenStreetMap": osm,
    "Google Satellite": googleSat,
    "Google Hybrid": googleHybrid,
    "Esri Satellite": esriSat
};

const plotsLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:D-12_GCS_11032024', format: 'image/png', transparent: true, opacity: 1.0, maxZoom: 50
});
const boundaryLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:ICT_Boundary', format: 'image/png', transparent: true, opacity: 1.0
});
const ZonesLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:ICT_Zones', format: 'image/png', transparent: true, opacity: 1.0
});
const RoadsLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:Major_Roads', format: 'image/png', transparent: true, opacity: 1.0
});
const RailwayLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:Railway_Line', format: 'image/png', transparent: true, opacity: 1.0
});
const sectors = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:Sector_and_Sub_Sector_Boundaries', format: 'image/png', transparent: true, opacity: 1.0
});

const geotiff = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:D-12_tiff', format: 'image/png', transparent: true, opacity: 1.0
});
 const subzones = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: '	demo:Zone_4_Sub_Zones', format: 'image/png', transparent: true, opacity: 1.0
});

const HousingLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:Private_Housing_Schemes', format: 'image/png', transparent: true
});

const WaterNetworkLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:Main_WaterSupply_Network', format: 'image/png', transparent: true
});

const InternalLinesLayer = L.tileLayer.wms("http://localhost:8080/geoserver/demo/wms", {
    layers: 'demo:Internal_WaterSupply_Network_GCS',
    format: 'image/png',
    transparent: true,
    opacity: 1.0
});

const landLayers = {
  "Plots Layer": plotsLayer,
  "Housing Schemes": HousingLayer,
  "Railway Lines": RailwayLayer,
  "Major Roads": RoadsLayer,
  "Sectors/Subsectors": sectors,
  "Sub Zones": subzones,
  "Zones": ZonesLayer,
  "ICT Boundary": boundaryLayer,
  "GeoTIFF Layer D12": geotiff
};

const waterLayers = {
  "Water Supply Network": WaterNetworkLayer,
  "Internal Water Lines": InternalLinesLayer
};

function createOverlayGroup(title, layersObj, isBase = false) {
  const dropdownDiv = document.getElementById("layerDropdown");

  const section = document.createElement("div");
  section.className = "layer-section";

  const header = document.createElement("div");
  header.className = "layer-header";
  header.innerHTML = `${title} ⮟`;

  const content = document.createElement("div");
  content.className = "layer-content";
  content.style.display = "none";

  header.onclick = () => {
    content.style.display =
      content.style.display === "block" ? "none" : "block";
  };

  Object.keys(layersObj).forEach(name => {
    const label = document.createElement("label");
    label.style.display = "block";

    const input = document.createElement("input");
    input.type = isBase ? "radio" : "checkbox";
    if (isBase) input.name = "basemap";

    input.onchange = () => {
      if (isBase) {
        Object.values(layersObj).forEach(l =>
          map.hasLayer(l) && map.removeLayer(l)
        );
        layersObj[name].addTo(map);
      } else {
        input.checked
          ? layersObj[name].addTo(map)
          : map.removeLayer(layersObj[name]);
      }
    };

    label.appendChild(input);
    label.append(" " + name);

    if (!isBase) {
      const slider = document.createElement("input");
      slider.type = "range";
      slider.min = 0;
      slider.max = 1;
      slider.step = 0.1;
      slider.value = layersObj[name].options.opacity || 1;
      slider.className = "opacity-slider";
      slider.oninput = e =>
        layersObj[name].setOpacity(parseFloat(e.target.value));
      label.appendChild(slider);
    }

    content.appendChild(label);
  });

  section.appendChild(header);
  section.appendChild(content);
  dropdownDiv.appendChild(section);
}

createOverlayGroup("Base Layers", baseMaps, true);
createOverlayGroup("Land Layers", landLayers);
createOverlayGroup("Water Layers", waterLayers);

function toggleDropdown() {
  const content = document.querySelector(".dropdown-content");
  content.style.display =
    content.style.display === "block" ? "none" : "block";
}


let identifyActive=false, plotsData=[];
document.getElementById('identifyBtn').addEventListener('click', ()=>{identifyActive=!identifyActive; alert(identifyActive?"Identify ON: Click map":"Identify OFF");});

map.on('click', e=>{
    if(!identifyActive) return;
    if(!plotsData || plotsData.length===0) return;

    const lat=e.latlng.lat, lng=e.latlng.lng;
    const tolerance=0.0002;

    let nearest=null, minDistance=Infinity;
    plotsData.forEach(p=>{
        const plotLat=parseFloat(p.Latitude??p.latitude), plotLng=parseFloat(p.Longitude??p.longitude);
        if(isNaN(plotLat)||isNaN(plotLng)) return;
        const d=Math.hypot(plotLat-lat, plotLng-lng);
        if(d<tolerance && d<minDistance){ nearest=p; minDistance=d; }
    });

    if(nearest){
        const popupContent=`
        <b>Sector:</b> ${nearest.Sector??'-'}<br>
        <b>Subsector:</b> ${nearest.Subsector??'-'}<br>
        <b>Plot:</b> ${nearest.Plot??'-'}<br>
        <b>Street:</b> ${nearest['Street_No/Road']??nearest.Street??'-'}<br>
        <b>Type:</b> ${nearest.Type??'-'}<br>
        <b>Size:</b> ${nearest.Size??'-'}<br>
        <b>Latitude:</b> ${nearest.Latitude??nearest.latitude}<br>
        <b>Longitude:</b> ${nearest.Longitude??nearest.longitude}
        `;
        L.popup().setLatLng([nearest.Latitude??nearest.latitude, nearest.Longitude??nearest.longitude]).setContent(popupContent).openOn(map);
    } else {
        L.popup().setLatLng([lat,lng]).setContent(`<b>Coordinates</b><br>Lat: ${lat.toFixed(6)}<br>Lng: ${lng.toFixed(6)}`).openOn(map);
    }
});

fetch('get_plots.php').then(r=>r.json()).then(data=>{plotsData=data;});
function printMap() {
  map.invalidateSize(); 
  window.print();         
}
const downloadBtn = document.getElementById("downloadBtn");
downloadBtn.addEventListener("click", printMap);

map.doubleClickZoom.disable();
const drawnItems = new L.FeatureGroup().addTo(map);
let activeDrawer = null;
const lineDrawer = new L.Draw.Polyline(map, {
  shapeOptions: { color: 'red' }
});

const areaDrawer = new L.Draw.Polygon(map, {
  allowIntersection: false,
  showArea: false,
  shapeOptions: { color: 'blue' }
});

const legendBtn = document.getElementById('legendBtn');
const legendBox = document.getElementById('legendBox');
legendBtn.addEventListener('click', () => {
  legendBox.style.display =
    legendBox.style.display === 'none' ? 'block' : 'none';
});

const measureLineBtn = document.getElementById("measureLineBtn");
const measureAreaBtn = document.getElementById("measureAreaBtn");
const clearBtn = document.getElementById("clearMeasureBtn");

measureLineBtn.onclick = () => {
  deactivateCurrentDraw();
  activeDrawer = lineDrawer;
  lineDrawer.enable();
  clearBtn.style.display = "inline-block";
};

measureAreaBtn.onclick = () => {
  deactivateCurrentDraw();
  activeDrawer = areaDrawer;
  areaDrawer.enable();
  clearBtn.style.display = "inline-block";
};

clearBtn.onclick = () => {
  drawnItems.clearLayers();
  map.closePopup();
  deactivateCurrentDraw();
  clearBtn.style.display = "none";
};
function deactivateCurrentDraw() {
  if (activeDrawer) {
    activeDrawer.disable();
    activeDrawer = null;
  }
}
function getFirstRing(layer) {
  const latlngs = layer.getLatLngs();
  return Array.isArray(latlngs[0]) ? latlngs[0] : latlngs;
}

map.on(L.Draw.Event.CREATED, function (e) {
  const layer = e.layer;
  drawnItems.addLayer(layer);

  let info = "";
  if (e.layerType === "polyline") {
    const pts = layer.getLatLngs();
    let meters = 0;

    for (let i = 0; i < pts.length - 1; i++) {
      meters += pts[i].distanceTo(pts[i + 1]);
    }

    const feet = meters * 3.28084;

    info = feet > 5280
      ? (feet / 5280).toFixed(2) + " miles"
      : feet.toFixed(2) + " ft";
  }
  else if (e.layerType === "polygon") {
    const ring = getFirstRing(layer);

    const m2 = Math.abs(L.GeometryUtil.geodesicArea(ring));
    const sqft = m2 * 10.7639;

    info = sqft > 43560
      ? (sqft / 43560).toFixed(2) + " acres"
      : sqft.toFixed(2) + " ft²";
  }

  const center = layer.getBounds().getCenter();

  L.popup({
    closeButton: false,
    autoClose: false,
    className: "measurement-popup"
  })
    .setLatLng(center)
    .setContent(`<b>${info}</b>`)
    .openOn(map);

  deactivateCurrentDraw();
});

let coordMarker;

document.getElementById('searchCoordBtn').addEventListener('click', () => {
    const lat = parseFloat(document.getElementById('latInput').value);
    const lng = parseFloat(document.getElementById('lngInput').value);

    if (isNaN(lat) || isNaN(lng)) {
        return alert("Please enter valid latitude and longitude!");
    }
    if (coordMarker) {
        map.removeLayer(coordMarker);
    }
    coordMarker = L.marker([lat, lng]).addTo(map)
        .bindPopup(`<strong>Coordinates:</strong><br>Lat: ${lat}, Lng: ${lng}`)
        .openPopup();

    map.setView([lat, lng], 16); 
});

