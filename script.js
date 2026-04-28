const cityname = document.querySelector('.cityname');
const temp = document.querySelector('.temp');
const condition = document.querySelector('.conditiion');
const button = document.querySelector('.search');
const div = document.querySelector('.weather-info');
const city = document.querySelector('.city');
let html = '';

async function fetchWeather(city){
    const api_key = 'c007950f099a6991a195e3a4b20a9c54';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;


 try {
        const response = await fetch(url);
        if(!response.ok){
            const error = new Error ('City not found');
            throw error;
            alert('City not found');
        } else{
            const data = await response.json();
            console.log(data);
            html = '';
            html += `
            <div class="weather-info">
      <h2 class="cityname">${city}</h2>
      <p class="temp">Temperature: ${data.main.temp} °C</p>
      <p class="conditiion">Condition: ${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind Speed: ${data.wind.speed} m/s</p>
      <p>Cloudiness: ${data.clouds.all}%</p>
    </div>
            `;
            city.value = '';
            div.innerHTML = html;  
        }
    } catch (error) {
        alert('City not found');
    }

}

button.addEventListener('click', () =>{
    // const city = document.querySelector('.city').value;
    fetchWeather(city.value);
});