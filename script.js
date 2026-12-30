const API_Url="https://goweather.xyz/v2/weather/kenya"

const btn= document.getElementById(`fetch-weather`)
const display= document.getElementById(`weather-display`)

btn.addEventListener(`click`, async()=>{
    try{
        display.textContent=`fetching waether data...`;

        const response= await fetch(API_Url)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data =await response.json();

        display.innerHTML = `
            <p>City: ${data.city}</p>
            <p>Temperature: ${data.temperature}°C</p>
            <p>Condition: ${data.condition}</p>
        `;
    }
        catch (error) {
        // Handle errors gracefully
        display.textContent = `Error: ${error.message}`;
        }
});
    