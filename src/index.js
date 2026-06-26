import renderData from "./display.js";
import retrieveData from "./getData.js";
import './styles.css';

const searchButton = document.querySelector('.search-button');
const ownLocButton = document.querySelector('.own-loc');
const searchInput = document.querySelector('#search');
const loading = document.querySelector('.loading');
function finallyReplacement(){
    loading.classList.add('hidden');
}
function renderWeather(){
    const encodedValue = encodeURIComponent(searchInput.value);

    retrieveData(encodedValue).then(weatherData => renderData(weatherData));
}

searchButton.addEventListener('click',(event) => {
    event.preventDefault();
    renderWeather();
});
searchInput.addEventListener('keydown',(e)=>{
    
    if(e.key === 'Enter'){
        e.preventDefault();
        renderWeather();
    }
});

ownLocButton.addEventListener('click', (e)=> {
    e.preventDefault();
    loading.classList.remove('hidden');

    navigator.geolocation.getCurrentPosition(
    (position) => {
      const {latitude, longitude} = position.coords;
      const currLocation = `${latitude},${longitude}`;
      retrieveData(currLocation).then(weatherData => renderData(weatherData));
        finallyReplacement();
    },
    (error) => {
        finallyReplacement();
      console.error(`Error code ${error.code}: ${error.message}`);
    });
});