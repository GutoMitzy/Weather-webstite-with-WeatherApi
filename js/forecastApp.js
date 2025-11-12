function infoForecastDay() {
    const city = document.getElementById("city-input").value;
    return filterForecastKeys(city);
}

function updateInfoForecast(data) {
    data.temp = Math.round(data.temp) + '°C';

    return data.temp;
}

async function createForecast() {
    const infoDia = await infoForecastDay();
    const container = document.getElementById('forecast-container');
    container.innerHTML = '';

    for (const dayData of infoDia) {
        if (!dayData) continue;
        showForecast(container, dayData);
    }
}

function showForecast(container, dayData) {
    const date = dayData.date;
    const icon = `https:${dayData.condition}`;
    const temp = updateInfoForecast(dayData); 

    const dayElement = `
        <div class="forecast-day">
            <p class="day-name">${date}</p>
            <img src="${icon}" class="forecast-icon my-2">
            <p class="day-temp">${temp}</p>
        </div>
    `;

    container.innerHTML += dayElement;
}