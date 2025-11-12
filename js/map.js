let map;

function createMapData(data) {
    console.log(`LOCATION RECEBIDA: ${data} - ${typeof data}`);

    const lat = data.location.lat;
    const lon = data.location.lon;

    console.log('LAT:', lat, 'LON:', lon);

    if (!map) {
        map = L.map('map', {
            center: [lat, lon],
            zoom: 6,
            zoomControl: true,
            scrollWheelZoom: true,
            dragging: true,
            doubleClickZoom: true,
            touchZoom: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap',
            maxZoom: 18
        }).addTo(map);

        precipitationLayer = L.tileLayer(
            `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${api_key.key_map}`,
            {
                attribution: '© OpenWeatherMap',
                opacity: 0.8
            }
        ).addTo(map);

    } else {
        map.setView([lat, lon], 6);
    }
}
