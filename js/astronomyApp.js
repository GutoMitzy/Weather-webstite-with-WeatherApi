function infoAstronomy() {
    const city = document.getElementById("city-input").value;
    return filterAstronomy(city);
}

async function updateInfoAstronomy(key, value) {
    if(key === 'moon_phase') {
        const response = await fetch("js/weatherTranslation.json");
        translations = await response.json();
        console.log(translations[value])
        return translations[value] || value;
    }

    return value;
}

async function showAstronomy() {
    const infoAstro = await infoAstronomy();
    console.log(infoAstro);

    Object.entries(infoAstro).forEach(async ([key, value]) => {
        let elementId = document.getElementById(key);
        const formattedInfo = await updateInfoAstronomy(key, value);
        elementId.textContent = formattedInfo;
    });
}