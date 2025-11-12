# ☀️ Clima & Tempo

Um projeto de aprendizado de **previsão do tempo**, que utiliza a API da **[WeatherAPI](https://www.weatherapi.com/)** e **OpenStreetMap + Leaflet** para exibir informações meteorológicas e mapas dinâmicos com base na sua cidade 🌍.

![Weather Banner](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)
![Weather Banner](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)
![Weather Banner](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=black)
![Weather Banner](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)
![Weather Banner](https://img.shields.io/badge/WeatherAPI-00A0E4?logo=cloud&logoColor=white)

---

## 📸 Demonstração

> O usuário digita o nome da cidade, recebe sugestões automáticas, e o sistema mostra:
> - Temperatura atual 🌡️  
> - Condição do tempo atual e pra semana☁️  
> - Velocidade do vento, umidade e índice UV 🌬️  
> - Localização da cidade no mapa com camada de precipitação interativa 🌧️  

---

## 🧠 Tecnologias Utilizadas

- **Leaflet.js** – integração de mapas dinâmicos  
- **OpenWeatherMap Tiles** – camada de precipitação no mapa  
- **WeatherAPI** – dados meteorológicos em tempo real  

---

## 💅 Funcionalidades

✅ **Autocomplete inteligente** de cidades  
✅ **Exibição dinâmica** do ícone de condição do tempo  
✅ **Interface leve, moderna e responsiva**  
✅ **Totalmente em português** 🇧🇷

---

## 🧩 Próximas Melhorias

- [ ] Tema claro/escuro automático  
- [ ] Favoritar cidades para mostrar no dashboard (no momento esta sem conteúdo)
- [ ] Gráficos de previsão de temperatura

## ⚙️ Estrutura do Projeto

Deve ser adicionada a pasta **`env`**, com o arquivo **`config.js`**, incluindo:

```js
const api_key = {
    key_weather: "SUA_KEY_WEATHERAPI",
    key_map: "SUA_KEY_LEAFLET"
};
```

🧑‍💻 
💼 Projeto pessoal de estudos e aprimoramento em APIs e JavaScript.
