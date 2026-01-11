const inputEl = document.getElementById("input");
const btnEl = document.getElementById("btn");
const cityOutputEl = document.getElementById("cityOutput");
const tempOutputEl = document.getElementById("tempOutput");
const countryOutputEl = document.getElementById("countryOutput");
const errorEl = document.getElementById("error");
const historyListEl = document.getElementById("historyList");
const countryNameEl = document.getElementById("countryName");
const populationEl = document.getElementById("population");
const regionEl = document.getElementById("region");



let history = [];


// Load History From LocalStorage On Start

const savedHistory = JSON.parse(localStorage.getItem("weatherHistory")) || [];

history = savedHistory;

renderHistory();



const API_URL1 = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY1 = "5359c1f589935e96e4a65aac3fe03149";

const API_URL2 = "";




async function getWeather() {

    // Loading...

    cityOutputEl.textContent = "Loading...";
    countryNameEl.textContent = "";
    populationEl.textContent = "";
    regionEl.textContent = "";
    tempOutputEl.textContent = "";
    countryOutputEl.textContent = "";
    errorEl.textContent = "";

    // input value

    let city = inputEl.value;

    // Empty Check

    if (city === "") {
        errorEl.textContent = "Please Enter City Name!!";
        cityOutputEl.textContent = "Sorry!";
        return;
    }

    // API URL 

    let fullURL = `${API_URL1}?q=${city}&appid=${API_KEY1}&units=metric`;

    // API Call

    try {

        const response = await fetch(fullURL);

        if (!response.ok) {
            throw new Error("City Not Found!");

        }

        const data = await response.json();

        // UI Update

        cityOutputEl.textContent = data.name;

        tempOutputEl.textContent = "Temperature: " + data.main.temp + "C";

        countryOutputEl.textContent = "Country: " + data.sys.country;


        // Duplicate Remove
        history = history.filter(
            c => c.toLowerCase() !== data.name.toLowerCase()
        );

        // Save City To History

        history.push(data.name);

        // last 5

        if (history.length > 5) {
            history = history.slice(history.length - 5);
        }

        renderHistory();

        localStorage.setItem("weatherHistory", JSON.stringify(history));





        // Country Code From Weather API
        let countryCode = data.sys.country;

        // Second API Call (Country Info)
        const countryRes = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);

        const countryData = await countryRes.json();

        // UI Update
        countryNameEl.textContent = "Country: " + countryData[0].name.common;
        populationEl.textContent = "Population: " + (countryData[0].population / 1000000).toFixed(1) + "M";
        regionEl.textContent = "Region: " + countryData[0].region;


    } catch (error) {

        // Error Handling

        errorEl.textContent = "City Not Found!!";
        cityOutputEl.textContent = "";
    }
}


function renderHistory() {
    historyListEl.innerHTML = "";

    history.forEach(city => {
        let li = document.createElement("li");
        li.textContent = city;

        // City Load By click
        li.addEventListener('click', () => {

            inputEl.value = city;
            getWeather();
        });

        historyListEl.appendChild(li);
    });
}


btnEl.addEventListener('click', getWeather);

