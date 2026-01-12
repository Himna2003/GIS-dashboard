<?php
header("Content-Type: application/json");

$host = "localhost";
$user = "root";   
$pass = "";       
$dbname = "housing_data";  

$conn = new mysqli($host, $user, $pass, $dbname);
if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed: " . $conn->connect_error]));
}
$sql = "SELECT
        h.name,
        h.directorate,
        h.area,
        h.length,
        d.latitude,
        d.longitude
    FROM housing_schemes AS h
    JOIN housing_data AS d
    ON h.name = d.name";

$result = $conn->query($sql);

$locations = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        $locations[] = $row;
    }
}

echo json_encode($locations);
$conn->close();
?>
