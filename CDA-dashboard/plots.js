// plots.js - load plots & handle sidebar search
const sector = document.getElementById('sector');
const subsector = document.getElementById('subsector');
const plot = document.getElementById('plot');
const type = document.getElementById('type');
const street = document.getElementById('street');
const corner = document.getElementById('corner');
const size = document.getElementById('size');
const latSpan = document.getElementById('lat');
const lngSpan = document.getElementById('lng');
const areaInfo = document.getElementById('areaInfo');

let allPlots = [];
let marker;

// Load plot data
fetch('get_plots.php')
  .then(res => res.json())
  .then(data => {
    allPlots = data;

    // Populate unique dropdown lists
    const sectors = [...new Set(data.map(r => r.Sector))];
    const subsectors = [...new Set(data.map(r => r.Subsector))];
    const streets = [...new Set(data.map(r => r["Street_No/Road"]))];
    const plots = [...new Set(data.map(r => r.Plot))];

    populateList('sectorList', sectors);
    populateList('subsectorList', subsectors);
    populateList('streetList', streets);
    populateList('plotList', plots);

    // Enable Identify button only after data is loaded
    const identifyBtn = document.getElementById('identifyBtn');
    if (identifyBtn) identifyBtn.disabled = false;
  })
  .catch(err => console.error("Failed to load plots:", err));

function populateList(id, arr) {
  const list = document.getElementById(id);
  if (!list) return;
  list.innerHTML = "";
  arr.forEach(i => {
    const opt = document.createElement('option');
    opt.value = i;
    list.appendChild(opt);
  });
}

// Sidebar toggle
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleSidebar');
if (toggleBtn) toggleBtn.addEventListener('click', () => sidebar.classList.toggle('closed'));

// Filtering
function filterPlots() {
  const s = document.getElementById('sectorInput').value.toLowerCase();
  const ss = document.getElementById('subsectorInput').value.toLowerCase();
  const st = document.getElementById('streetInput').value.toLowerCase();

  let filtered = allPlots;
  if (s) filtered = filtered.filter(r => r.Sector.toLowerCase().includes(s));
  if (ss) filtered = filtered.filter(r => r.Subsector.toLowerCase().includes(ss));
  if (st) filtered = filtered.filter(r => r["Street_No/Road"] && r["Street_No/Road"].toLowerCase().includes(st));

  populateList('plotList', [...new Set(filtered.map(r => r.Plot))]);
}

function filterSubsectors() {
  const s = document.getElementById('sectorInput').value.toLowerCase();
  let filtered = allPlots;
  if (s) filtered = filtered.filter(r => r.Sector.toLowerCase().includes(s));
  populateList('subsectorList', [...new Set(filtered.map(r => r.Subsector))]);
}

function filterStreets() {
  const s = document.getElementById('sectorInput').value.toLowerCase();
  const ss = document.getElementById('subsectorInput').value.toLowerCase();
  let filtered = allPlots;
  if (s) filtered = filtered.filter(r => r.Sector.toLowerCase().includes(s));
  if (ss) filtered = filtered.filter(r => r.Subsector.toLowerCase().includes(ss));
  populateList('streetList', [...new Set(filtered.map(r => r["Street_No/Road"]))]);
}

// Input listeners
document.getElementById('sectorInput').addEventListener('input', () => { filterSubsectors(); filterStreets(); filterPlots(); });
document.getElementById('subsectorInput').addEventListener('input', () => { filterStreets(); filterPlots(); });
document.getElementById('streetInput').addEventListener('input', () => { filterPlots(); });

// Search form submission
document.getElementById('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const s = document.getElementById('sectorInput').value.toLowerCase();
  const ss = document.getElementById('subsectorInput').value.toLowerCase();
  const st = document.getElementById('streetInput').value.toLowerCase();
  const p = document.getElementById('plotInput').value.toLowerCase();

  const result = allPlots.find(r =>
    (!s || r.Sector.toLowerCase().includes(s)) &&
    (!ss || r.Subsector.toLowerCase().includes(ss)) &&
    (!st || (r["Street_No/Road"] && r["Street_No/Road"].toLowerCase().includes(st))) &&
    (!p || r.Plot.toString().toLowerCase().includes(p))
  );

  if (!result) {
    alert("No matching plot found!");
    return;
  }

  const lat = parseFloat(result.Latitude);
  const lon = parseFloat(result.Longitude);

  if (!isNaN(lat) && !isNaN(lon)) {
    if (marker) map.removeLayer(marker);

    marker = L.marker([lat, lon]).addTo(map);

    const popupContent = `
      <strong>Plot:</strong> ${result.Plot} <br>
      <strong>Sector:</strong> ${result.Sector} <br>
      <strong>Subsector:</strong> ${result.Subsector} <br>
      <strong>Type:</strong> ${result.Type} <br>
      <strong>Street/Road:</strong> ${result["Street_No/Road"]} <br>
      <strong>Size (sq_meters):</strong> ${result.Size} <br>
    `;

    marker.bindPopup(popupContent).openPopup();
    map.setView([lat, lon], 16);
  }
});
