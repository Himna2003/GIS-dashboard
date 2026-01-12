<?php
session_start();
if (!isset($_SESSION['user'])) {
  header("Location: login.php");
  exit();
}
?>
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
    <h3>Search Plot</h3>
    <form id="searchForm" class="search-form">
      <div class="form-group">
        <label>Sector:</label>
        <input list="sectorList" id="sectorInput" placeholder="Select or type sector">
        <datalist id="sectorList"></datalist>
      </div>
      <div class="form-group">
        <label>Subsector:</label>
        <input list="subsectorList" id="subsectorInput" placeholder="Select or type subsector">
        <datalist id="subsectorList"></datalist>
      </div>
      <div class="form-group">
        <label>Street No/Road:</label>
        <input list="streetList" id="streetInput" placeholder="Select or type street">
        <datalist id="streetList"></datalist>
      </div>
      <div class="form-group">
        <label>Plot:</label>
        <input list="plotList" id="plotInput" placeholder="Select or type plot">
        <datalist id="plotList"></datalist>
      </div>
      <button type="submit">Search</button>
    </form>
  </div>
  <div class="sidebar-links">
  <button id="housingBtn" onclick="window.location.href='private_housing.php'">
    Private Housing Schemes
  </button>
  <button id="logoutBtn" onclick="window.location.href='logout.php'">
    Logout</button>
</div>
</div>
        

    <div id="areaInfo">
      <p><strong>Sector:</strong> <span id="sector"></span></p>
      <p><strong>Subsector:</strong> <span id="subsector"></span></p>
      <p><strong>Plot:</strong> <span id="plot"></span></p>
      <p><strong>Type:</strong> <span id="type"></span></p>
      <p><strong>Street No/Road:</strong> <span id="street"></span></p>
      <p><strong>Corner Status:</strong> <span id="corner"></span></p>
      <p><strong>Size sq_meters:</strong> <span id="size"></span></p>
      <p><strong>Latitude:</strong> <span id="lat"></span></p>
      <p><strong>Longitude:</strong> <span id="lng"></span></p>
    </div>

  <div id="map-container">
  <div id="map-tools">
    <button id="identifyBtn" title="Identify Feature"><i class="fa-solid fa-info-circle"></i></button>
    <button id="legendBtn" title="Legend"><i class="fa-solid fa-layer-group"></i></button>
    <button id="measureLineBtn" title="Measure Distance"><i class="fa-solid fa-ruler"></i></button>
    <button id="measureAreaBtn" title="Measure Area"><i class="fa-solid fa-draw-polygon"></i></button>
    <button id="downloadBtn" title="Download Map"><i class="fa-solid fa-download"></i></button>
    <button id="clearMeasureBtn" style="display:none;" title="Clear Measurements"><i class="fa-solid fa-trash"></i></button>
    <input id="latInput" type="number" step="any" placeholder="Latitude" style="width:80px;">
    <input id="lngInput" type="number" step="any" placeholder="Longitude" style="width:80px;">
    <button id="searchCoordBtn" title="Search Coordinate"><i class="fa-solid fa-location-crosshairs"></i></button>
  </div>
  <div id="legendBox">
  <h4>Legend</h4>
  <div class="legend-item">
    <span class="legend-color boundary"></span>ICT Boundary </div>
   <div class="legend-item">
    <span class="legend-color zones"></span>Zone </div>
  <div class="legend-item">
    <span class="legend-color sector"></span> Sector Boundary </div>
  <div class="legend-item">
    <span class="legend-color road"></span> Road </div>
  <div class="legend-item">
    <span class="legend-color water"></span> Water Network </div>
   <div class="legend-item">
    <span class="legend-color housingschemes"></span>Housing Schemes </div>
  </div>
  <div id="map"></div>
  <div class="dropdown">
    <button onclick="toggleDropdown()">Dataset Layers ⮟</button>
      <div class="dropdown-content" id="layerDropdown"></div>
  </div>
</div>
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
 <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
 <script src="plots.js"></script>
 <script src="maps.js"></script>
 
</body>
</html>
