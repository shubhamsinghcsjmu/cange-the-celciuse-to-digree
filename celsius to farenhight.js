function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

// Example usage:
let cTemp = 25;
let fTemp = celsiusToFahrenheit(cTemp);
console.log(`${cTemp}°C = ${fTemp}°F`);
