<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Capital Development Authority</title>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <link rel="stylesheet" href="https://makinacorpus.github.io/Leaflet.GroupedLayerControl/leaflet.groupedlayercontrol.min.css"/>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"/>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet.draw/1.0.4/leaflet.draw.css"/>
  <link rel="stylesheet" href="plots.css" />
</head>
<body>
  <div id="sidebar">
  <button id="toggleSidebar">☰</button>
  <div class="search-container">
    <h3>Search Housing</h3>
    <div class="form-group">
      <label>Name:</label>
      <input id="nameInput" class="search-box" placeholder="Search Name">
      <div id="nameDropdown" class="dropdown-list"></div>
      <label>Directorate:</label>
      <input id="directorateInput" class="search-box" placeholder="Search Directorate">
      <div id="directorateDropdown" class="dropdown-list"></div>
    </div>
    <button id="searchBtn" type="button">Search</button>
  </div>
  <div class="sidebar-links">
    <button id="plotsBtn" onclick="window.location.href='plots.php'">Plots Map</button>
    <button id="logoutBtn" onclick="window.location.href='logout.php'">Logout</button>
  </div>
</div>
    <div id="areaInfo">
      <p><strong>Name:</strong> <span id="name"></span></p>
      <p><strong>Directorate:</strong> <span id="directorate"></span></p>
      <p><strong>Area:</strong> <span id="area"></span></p>
      <p><strong>Lenght:</strong> <span id="type"></span></p>
    </div>

  <div id="map-container">
  <div id="map-tools">
    <button id="identifyBtn" title="Identify Feature"><i class="fa-solid fa-info-circle"></i></button>
    <button id="measureLineBtn" title="Measure Distance"><i class="fa-solid fa-ruler"></i></button>
    <button id="measureAreaBtn" title="Measure Area"><i class="fa-solid fa-draw-polygon"></i></button>
    <button id="downloadBtn" title="Download Map"><i class="fa-solid fa-download"></i></button>
    <button id="clearMeasureBtn" style="display:none;" title="Clear Measurements"><i class="fa-solid fa-trash"></i></button>
    <input id="latInput" type="number" step="any" placeholder="Latitude" style="width:80px;">
    <input id="lngInput" type="number" step="any" placeholder="Longitude" style="width:80px;">
    <button id="searchCoordBtn" title="Search Coordinate"><i class="fa-solid fa-location-crosshairs"></i></button>
  </div>
  <div id="map"></div>
    <div class="dropdown">
    <button onclick="toggleDropdown()">Dataset Layers ⮟</button>
      <div class="dropdown-content" id="layerDropdown"></div>
  </div>
</div>
  <script src="https://makinacorpus.github.io/Leaflet.GroupedLayerControl/leaflet.groupedlayercontrol.min.js"></script>
  <script src="https://unpkg.com/leaflet-geometryutil"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
  <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
  <script src="https://unpkg.com/geotiff/dist/geotiff.browserify.min.js"></script>
  <script src="https://unpkg.com/plotty/dist/plotty.min.js"></script>
  <script src="https://unpkg.com/leaflet-geotiff/dist/leaflet-geotiff.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet.draw/1.0.4/leaflet.draw.js"></script>
  <script src="https://unpkg.com/georaster"></script>
  <script src="https://unpkg.com/georaster-layer-for-leaflet"></script>
  <script src="housing.js"></script>
  <script src="maps.js"></script>
 
</body>
</html>
