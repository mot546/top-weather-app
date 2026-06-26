async function changeBackground(word){
    try{
        // eslint-disable-next-line no-param-reassign
        word += "weather background";
        const response = await fetch(`https://api.giphy.com/v1/gifs/translate?api_key=cYADlsxSblOOf3eUiuM9FfzdkyS4dQPk&s=${word}`);
        const gifData = await response.json();
        const gif = gifData.data.images.original.url;

        document.body.style.backgroundImage = `url('${gif}')`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
    }
    catch(error){
        console.log(error);
    }

}

export default function renderData(weatherData){
    let value;
    const spanData = document.querySelectorAll('.data');
    const detailsDiv = document.querySelector('.details');
    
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
    detailsDiv.classList.remove('hidden');
    changeBackground(weatherData.days[0].conditions)
}

