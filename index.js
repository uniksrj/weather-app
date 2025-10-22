let cityNmae = document.querySelector('.weather_city');
let dateTime = document.querySelector('.weather_date_time');
let w_forecast = document.querySelector('.weather_forcast');
let w_temperature = document.querySelector('.weather_temperature');
let w_icon = document.querySelector('.weather_icon');
let w_mintem = document.querySelector('.weather_min');
let w_maxTem = document.querySelector('.weather_max');

let w_feelsLike = document.querySelector('.weather_feels_like');
let w_humidity = document.querySelector('.weather_humidity');
let w_wind = document.querySelector('.weather_wind');
let w_pressure = document.querySelector('.weather_pressure');

let citySearch = document.querySelector('.weather_search');

const convertcountrycode = (code) => {
    return new Intl.DisplayNames([code], { type: 'region' }).of(code);
}

const getDateTime = (datetime) => {
const curdtae = new Date(datetime * 1000);

const option = {
    weekday: "long",
    year : "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric"
}

return new Intl.DateTimeFormat('en-US',option).format(curdtae);
}

let city = "Ludhiana";

citySearch.addEventListener("submit", (e)=>{
    e.preventDefault();
    let cityNmae = document.querySelector(".city_name");
     city = cityNmae.value;
     getWeatherData();
     cityNmae.valu = "";
})

const changeKelvintoCelcius = () =>{

}

const getWeatherData = async ()=>{
    const weatherurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=e2bb9412c2f581f315ad89a564683a16&units=metric`
  try {
    const res = await fetch(weatherurl);
    const data =  await res.json();
    console.log(data);
    const {main,name,weather,wind,sys,dt } = data;

    cityNmae.innerHTML = `${name}, ${convertcountrycode(sys.country)}`;
    dateTime.innerHTML = getDateTime(dt);
    w_temperature.innerHTML = `${main.temp.toFixed()}&#176`;
    w_mintem.innerHTML = `Min ${main.temp_min.toFixed()}&#176`
    w_maxTem.innerHTML = `Max ${main.temp_max.toFixed()}&#176`

    w_forecast.innerHTML = `${weather[0].main}`
    w_icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${weather[0].icon}@4x.png">`

    w_feelsLike.innerHTML = `${main.feels_like.toFixed()}&#176`
    w_humidity.innerHTML = `${main.humidity}%`;
    w_wind.innerHTML = `${wind.speed}m/s`;
    w_pressure.innerHTML = `${main.pressure} hPa`;
  } catch (error) {
    console.log(error);
  }
}

document.body.addEventListener("load", getWeatherData());