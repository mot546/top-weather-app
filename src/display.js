import {format} from 'date-fns';

export default function renderData(weatherData){
    console.table(weatherData.days[0]);
    let value;
    const spanData = document.querySelectorAll('.data');

    for (let eachSpan of spanData){
        value = eachSpan.id
        if(weatherData.hasOwnProperty(value)){
            eachSpan.innerHTML = weatherData[value];
        }
        else if(weatherData.days[0].hasOwnProperty(value)){
            eachSpan.innerHTML = weatherData.days[0][value];
        }
    }
}
