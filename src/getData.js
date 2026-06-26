import {format} from 'date-fns';

export default async function retrieveData(location){
    let weatherData;
    const loading = document.querySelector('.loading');
try{
    loading.classList.remove('hidden');
    const dateToday = format(new Date(), 'yyyy-MM-dd');
    
    const url = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${dateToday}?key=AKJGBV9N932H765VYNC75WYAR`);
    
    weatherData = await url.json();
}
catch(error){
    alert(error);
}
finally{
    loading.classList.add('hidden');
}
return weatherData;
}