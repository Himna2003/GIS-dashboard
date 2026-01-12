const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleSidebar');
toggleBtn.addEventListener('click', () => {
  sidebar.classList.toggle('closed');
});
let sectors = [];
let marker = null;

// Load sectors from backend
fetch('get_sector.php')
  .then(res => res.json())
  .then(data => {
    sectors = data;
    console.log("Sectors loaded:", sectors); // Debug check
  })
  .catch(err => console.error("Error loading sectors:", err));

const input = document.getElementById("nameInput");
const dropdown = document.getElementById("nameDropdown");

input.addEventListener("input", () => {
  const search = input.value.toLowerCase();
  dropdown.innerHTML = "";

  if (!search) {
    dropdown.style.display = "none";
    return;
  }
  const filtered = sectors.filter(sec => 
    sec.Name?.toLowerCase().includes(search) || sec.name?.toLowerCase().includes(search)
  );

  if (filtered.length === 0) {
    dropdown.style.display = "none";
    return;
  }

  dropdown.style.display = "block";

  filtered.forEach(sec => {
    const item = document.createElement("div");
    item.className = "dropdown-item";
    item.textContent = sec.Name || sec.name;

    item.addEventListener("click", () => {
      selectSector(sec);
      dropdown.style.display = "none";
      input.value = sec.Name || sec.name;
    });

    dropdown.appendChild(item);
  });
});

function selectSector(sector) {
  const lat = parseFloat(sector.Latitude || sector.latitude);
  const lng = parseFloat(sector.Longitude || sector.longitude);

  if (isNaN(lat) || isNaN(lng)) {
    alert("Invalid coordinates");
    return;
  }

  document.getElementById('id').textContent = sector.id || "";
  document.getElementById('sectorName').textContent = sector.Name || sector.name;
  document.getElementById('sectorLat').textContent = lat;
  document.getElementById('sectorLng').textContent = lng;

  document.getElementById('areaInfo').style.display = 'block';

  if (marker) map.removeLayer(marker);

  marker = L.marker([lat, lng])
             .addTo(map)
             .bindPopup(sector.Name || sector.name)
             .openPopup();

  map.setView([lat, lng], 14);
}
