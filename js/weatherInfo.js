const weatherApi = {
    url: "http://api.weatherapi.com/v1/current.json",
}

const campos_mapping = {
    "city": "location.name",
    "country": "location.country",
    "local": "location.tz_id",
    "time": "location.localtime",
    "temp": "current.temp_c",
    "day": "current.is_day",
    "condition": "current.condition",
    "wind": "current.wind_kph",
    "humidity": "current.humidity",
    "feelslike": "current.feelslike_c",
    "uv": "current.uv"
};

function getValueByPath(obj, path) {
    const parts = path.split('.');
    return parts.reduce((current, part) => {
        if (current === null || typeof current === 'undefined') {
            return undefined;
        }
        return current[part];
    }, obj);
}

async function getWeather(city) {
    const res = await fetch(`${weatherApi.url}?key=${api_key.key_weather}&q=${city}&lang=pt`);
    const data = await res.json();
    return data;
}

async function filterWeather(city) {
    const weather = new Weather();

    const resApi = await getWeather(city);
    createMapData(resApi);

    for(const weatherKey in campos_mapping) {
        const apiPath = campos_mapping[weatherKey];
        weather[weatherKey] = getValueByPath(resApi, apiPath);
    }
    return weather;
};

class Weather {
  constructor({
    city = '',
    country = '',
    local = '',
    time = '',
    temp = null,
    day = null,
    condition = { text: '', icon: '' },
    wind = null,
    humidity = null,
    feelslike = null,
    uv = null
  } = {}) {
    this.city = city;
    this.country = country;
    this.local = local;
    this.time = time;
    this.temp = temp;
    this.day = day;
    this.condition = {
      text: (condition && condition.text) ? condition.text : '',
      icon: (condition && condition.icon) ? condition.icon : ''
    };
    this.wind = wind;
    this.humidity = humidity;
    this.feelslike = feelslike;
    this.uv = uv;
  }
}