import {format} from 'date-fns';
import renderData from './display.js';

export default async function retrieveData(location){

const dateToday = format(new Date(), 'yyyy-MM-dd');

const url = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${dateToday}?key=AKJGBV9N932H765VYNC75WYAR`);

const weatherData = await url.json();
return weatherData;
}
retrieveData('rosario%20cavite')
    .then(weatherData => {
        renderData(weatherData);
    });