function infoCidade() {
    const city = document.getElementById("city-input").value;
    return filterWeather(city);
}

function updateInfo(key, value) {
    if (typeof value === 'number') {
        value = Math.round(value);

        if (key === 'temp' || key === 'feelslike') {
            value += '°C';
        } else if (key === 'wind') {
            value += ' km/h';
        } else if (key === 'humidity') {
            value += '%';
        }
    }

    if (key === 'day') {
        value = value === 1 ? 'Dia' : 'Noite';
    }

    if(key === 'city') {
        value += ', ';
    }

    return value;
}

async function mostraPrevisao() {
    const info = await infoCidade();

    Object.entries(info).forEach(([key, value]) => {
        if (key === 'condition') {
            const conditionText = document.getElementById('condition');
            const conditionIcon = document.getElementById('condition-icon');

            conditionText.textContent = value.text;
            conditionIcon.src = `https:${value.icon}`;

        } else {
            const element = document.getElementById(key);
            const formattedInfo = updateInfo(key, value);
            element.textContent = formattedInfo;
        }
    });
}

