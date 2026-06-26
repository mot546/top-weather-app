import {format} from 'date-fns';

export default function renderData(weatherData){
    let value;
    const spanData = document.querySelectorAll('.data');


    Array.from(spanData).forEach((eachSpan) => {
        
        value = eachSpan.id
        if(Object.prototype.hasOwnProperty.call(weatherData, value)){
            // eslint-disable-next-line no-param-reassign
            eachSpan.textContent = weatherData[value];
        }
        else if(Object.prototype.hasOwnProperty.call(weatherData.days[0], value)){
            // eslint-disable-next-line no-param-reassign
            eachSpan.textContent = weatherData.days[0][value];
        }
    });
}
