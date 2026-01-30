// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function calculateBMI(weight, height) {
  return weight / (height * height);
}

const weight = parseFloat(prompt('Enter your weight in kilograms: '));
const height = parseFloat(prompt('Enter your height in meters: '));

const bmi = calculateBMI(weight, height);

console.log(
  `With height ${height}m, and weight ${weight}kg, my BMI is ${bmi}.`
);
