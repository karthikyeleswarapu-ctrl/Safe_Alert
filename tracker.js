import { loadLiveLocation } from "./firestore.js";

const params = new URLSearchParams(window.location.search);
const uid = params.get("uid");

let map;
let marker;

function initMap(lat, lng) {

    map = new google.maps.Map(
        document.getElementById("map"),
        {
            center: { lat, lng },
            zoom: 17
        }
    );

    marker = new google.maps.Marker({
        position: { lat, lng },
        map: map,
        title: "Live Location"
    });

}

async function updateMap() {

    if (!uid) {
        document.getElementById("status").innerHTML =
            "No User ID Found";
        return;
    }

    const location = await loadLiveLocation(uid);

    if (!location) {
        document.getElementById("status").innerHTML =
            "Waiting for location...";
        return;
    }

    const lat = location.latitude;
    const lng = location.longitude;

    document.getElementById("status").innerHTML =
        `Live Location<br>${lat.toFixed(6)}, ${lng.toFixed(6)}`;

    if (!map) {

        initMap(lat, lng);

    } else {

        marker.setPosition({ lat, lng });
        map.setCenter({ lat, lng });

    }

}

updateMap();
setInterval(updateMap, 3000);

