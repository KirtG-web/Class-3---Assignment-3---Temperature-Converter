function convertTemperature(temperature, scale) {
    let convertedTemp;
    if (scale === "C") {
        convertedTemp = (temperature * 9 / 5) + 32;
        return `${convertedTemp.toFixed(2)}°F`;
    } else if (scale === "F") {
        convertedTemp = (temperature - 32) * 5 / 9;
        return `${convertedTemp.toFixed(2)}°C`;
    } else {
        return "Invalid scale provided.";
    }
}

function displayConvertedTemperature() {
    const temperatureInput = parseFloat(document.getElementById('temperatureInput').value);
    const scaleSelect = document.getElementById('scaleSelect').value;
    const resultElement = document.getElementById('result');

    if (isNaN(temperatureInput)) {
        resultElement.textContent = "Please enter a valid number for temperature.";
        return;
    }

    resultElement.textContent = convertTemperature(temperatureInput, scaleSelect);
}