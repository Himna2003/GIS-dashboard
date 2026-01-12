const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleSidebar');
toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('closed');
});

let housingData = [];
let housingMarker = null;

fetch('get_housing.php')
  .then(res => res.json())
  .then(data => {
    housingData = data;
  })
  .catch(err => console.error("Error loading housing data:", err));

const nameInput = document.getElementById("nameInput");
const directorateInput = document.getElementById("directorateInput");
const nameDropdown = document.getElementById("nameDropdown");
const directorateDropdown = document.getElementById("directorateDropdown");

function createDropdown(inputEl, dropdownEl, key) {
  inputEl.addEventListener("input", () => {
    const search = inputEl.value.toLowerCase();
    dropdownEl.innerHTML = "";

    if (!search) {
      dropdownEl.style.display = "none";
      return;
    }

    const filtered = housingData.filter(h => h[key].toLowerCase().includes(search));
    if (filtered.length === 0) {
      dropdownEl.style.display = "none";
      return;
    }

    dropdownEl.style.display = "block";

    filtered.forEach(h => {
      const item = document.createElement("div");
      item.className = "dropdown-item";
      item.textContent = h[key];
      item.addEventListener("click", () => {
        inputEl.value = h[key];
        dropdownEl.style.display = "none";
        selectHousing(h);
      });
      dropdownEl.appendChild(item);
    });
  });
}

createDropdown(nameInput, nameDropdown, "name");
createDropdown(directorateInput, directorateDropdown, "directorate");

function selectHousing(h) {
  const lat = parseFloat(h.latitude);
  const lng = parseFloat(h.longitude);
  if (isNaN(lat) || isNaN(lng)) {
    alert("Invalid coordinates");
    return;
  }

document.getElementById('name').textContent = h.name;
document.getElementById('directorate').textContent = h.directorate;
document.getElementById('area').textContent = h.area;
document.getElementById('type').textContent = h.length;

if (housingMarker) map.removeLayer(housingMarker);

housingMarker = L.marker([lat, lng])
  .addTo(map)
  .bindPopup(`
    <strong>${h.name}</strong><br>
    <strong>Directorate:</strong> ${h.directorate}<br>
    <strong>Area:</strong> ${h.area}<br>
    <strong>Length:</strong> ${h.length}
  `)
  .openPopup();

map.setView([lat, lng], 16);
}

document.getElementById("searchBtn").addEventListener("click", () => {
  const nameVal = nameInput.value.toLowerCase();
  const dirVal = directorateInput.value.toLowerCase();

  const result = housingData.find(h =>
    (!nameVal || h.name.toLowerCase() === nameVal) &&
    (!dirVal || h.directorate.toLowerCase() === dirVal)
  );

  if (!result) return alert("No matching housing scheme found!");
  selectHousing(result);
});
