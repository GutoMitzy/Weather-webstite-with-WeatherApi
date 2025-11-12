const input = document.getElementById('city-input');
const suggestions = document.getElementById('suggestions');

input.addEventListener('input', async () => {
    const query = input.value.trim();

    if (query.length < 2) {
        suggestions.innerHTML = '';
        return;
    }

    const res = await fetch(`https://api.weatherapi.com/v1/search.json?key=${api_key.key_weather}&q=${query}`);
    const data = await res.json();

    const cityOnly = data.filter(city => city.region && city.country && city.lat && city.lon);

    suggestions.innerHTML = cityOnly
        .map(city => `<li>${city.name}, ${city.region} - ${city.country}</li>`)
        .join('');

    document.querySelectorAll('#suggestions li').forEach(li => {
        li.addEventListener('click', () => {
            input.value = li.textContent;
            suggestions.innerHTML = '';
        });
    });
});
