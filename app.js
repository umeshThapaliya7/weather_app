let input=document.querySelector("input");
let display=document.querySelector(".display");
let temperature=document.querySelector(".temperature");
let scattered=document.querySelector("#scatter");
let thunder=document.querySelector("#thund");
let searchBtn=document.querySelector("#search-btn");

const URL=`https://api.openweathermap.org/data/2.5/weather?appid=acd9d0935ff3576e7e45613492e00ec7&units=metric&q=`;


searchBtn.addEventListener("click",()=>{
    let cityName=input.value;
    showWeather(cityName);
})


const showWeather=async(cityName)=>{
   let weatherInfo=await fetch(URL+cityName);
   let response=await weatherInfo.json();
   display.innerText=response.name;
   console.log(response);
   temperature.innerText=response.main.temp+"°C";
};

