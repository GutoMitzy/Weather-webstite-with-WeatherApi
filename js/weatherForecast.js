const forecast = {
    url: "http://api.weatherapi.com/v1/forecast.json",
}

class Forecast {
    constructor(dayOne, dayTwo, dayThree, dayFour, dayFive, daySix, daySeven, dayEight) {
        this.dayOne = {
            date: dayOne.date,
            condition: dayOne.condition,
            temp: dayOne.temp
        }
        this.dayTwo = {
            date: dayTwo.date,
            condition: dayTwo.condition,
            temp: dayTwo.temp
        }
        this.dayThree = {
            date: dayThree.date,
            condition: dayThree.condition,
            temp: dayThree.temp
        }
        this.dayFour = {
            date: dayFour.date,
            condition: dayFour.condition,
            temp: dayFour.temp
        }
        this.dayFive = {
            date: dayFive.date,
            condition: dayFive.condition,
            temp: dayFive.temp
        }
        this.daySix = {
            date: daySix.date,
            condition: daySix.condition,
            temp: daySix.temp
        }
        this.daySeven = {
            date: daySeven.date,
            condition: daySeven.condition,
            temp: daySeven.temp
        }
        this.dayEight = {
            date: dayEight.date,
            condition: dayEight.condition,
            temp: dayEight.temp
        }
    }
}

function getForecast(city) {
    return fetch(`${forecast.url}?key=${api_key.key_weather}&q=${city}&days=8&lang=pt`).then(weather => {
        return weather.json();
   });
}

async function filterForecastKeys(city) {
    const data = await getForecast(city);
    const forecastDays = data.forecast.forecastday;

    const mappedDays = forecastDays.map(dayData => {
        return {
            date: dayData.date,
            condition: dayData.day.condition.icon,
            temp: dayData.day.avgtemp_c
        };
    });

    while (mappedDays.length < 8) {
        mappedDays.push({ date: null, condition: null, temp: null });
    }
    return mappedDays.slice(1, 8);
}

