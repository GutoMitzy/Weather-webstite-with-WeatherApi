const astronomyApi = {
    url: "http://api.weatherapi.com/v1/astronomy.json",
}

class Astronomy {
    constructor(sunrise, sunset, moon_phase) {
        this.sunrise = sunrise;
        this.sunset = sunset;
        this.moon_phase = moon_phase;
    }
}

function getAstronomy(city) {
    return fetch(`${astronomyApi.url}?key=${api_key.key_weather}&q=${city}&lang=pt`).then(weather => {
        return weather.json();
   });
}

function filterAstronomy(city) {
    const astronomy = new Astronomy();

    return getAstronomy(city).then((data) => {
        for(const key in astronomy) {
            astronomy[key] = data.astronomy.astro[key];
        }
        return astronomy;
    });
};


