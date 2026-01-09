const apiKey = "1e4ceafa79764d55235f017a65a17824";

const loader=document.getElementById("loader");
const card=document.getElementById("weatherCard");
const forecastBox=document.getElementById("forecast");

async function getWeather(city=null){
  const q=city||cityInput.value.trim();
  if(!q) return;

  loader.style.display="block";
  card.style.display="none";

  const url=`https://api.openweathermap.org/data/2.5/weather?q=${q}&units=metric&appid=${apiKey}`;
  const res=await fetch(url);
  const data=await res.json();

  const {lat,lon}=data.coord;
  getForecast(lat,lon);

  loader.style.display="none";
  card.style.display="block";

  cityName.innerText=data.name+", "+data.sys.country;
  temperature.innerText=Math.round(data.main.temp)+"°C";
  description.innerText=data.weather[0].description;
  feels.innerText=data.main.feels_like+"°C";
  humidity.innerText=data.main.humidity+"%";
  pressure.innerText=data.main.pressure+"hPa";
  wind.innerText=data.wind.speed+"km/h";
  weatherIcon.src=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

async function getForecast(lat,lon){
  const url=`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
  const res=await fetch(url);
  const data=await res.json();
  forecastBox.innerHTML="";

  for(let i=0;i<data.list.length;i+=8){
    const d=data.list[i];
    const day=document.createElement("div");
    day.className="day";
    day.innerHTML=`
      <p>${new Date(d.dt_txt).toDateString().slice(0,3)}</p>
      <img src="https://openweathermap.org/img/wn/${d.weather[0].icon}.png">
      <p>${Math.round(d.main.temp)}°C</p>
    `;
    forecastBox.appendChild(day);
  }
}

modeToggle.onclick=()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem("dark",document.body.classList.contains("dark"));
}

if(localStorage.getItem("dark")=="true") document.body.classList.add("dark");
