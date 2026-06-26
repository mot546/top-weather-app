import renderData from "./display.js";
import retrieveData from "./getData.js";

const searchButton = document.querySelector('.search-button');
const ownLocButton = document.querySelector('.own-loc');
const searchInput = document.querySelector('#search');

searchButton.addEventListener('click',(event) => {
    event.preventDefault();
    const encodedValue = encodeURIComponent(searchInput.value);

    retrieveData(encodedValue).then(weatherData => renderData(weatherData));
});