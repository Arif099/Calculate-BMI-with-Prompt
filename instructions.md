
## Introduction

In this coding exercise, you will learn how to create a simple BMI calculator using JavaScript with user input for weight and height. We will create a function to calculate BMI and then collect user input for weight and height using `prompt` and `parseFloat`.

## Step by Step Code

1. Create a function named `calculateBMI` that takes two arguments: `weight` and `height`. The function should return the calculated BMI using the formula: `weight / (height * height)`.



2. Declare two variables, `weight` and `height`, representing an individual's weight in kilograms and height in meters respectively. Use `prompt` to collect user input and `parseFloat` to convert it to a number. For example, prompt the user to enter their weight in kilograms and height in meters:

```javascript
const weight = parseFloat(prompt("Enter your weight in kilograms:"));
// Add height variable
```

3. Use the `calculateBMI` function to calculate the individual's BMI and store it in a variable named `bmi`.


4. Use `console.log` to print the height, weight, and calculated BMI to the console.

```javascript
console.log(`With height ${height}m, and weight ${weight}kg, my bmi is ${bmi}`);
```

## What the Console Should Look Like

After running the code and entering user input, the console output should show the height, weight, and calculated BMI:

```
With height 1.7m, and weight 70kg, my bmi is 24.221453287197235
```

## Collapsible Summary Answer

<details>
<summary>Here is the final code for the updated coding exercise:</summary>

```javascript
function calculateBMI(weight, height) {
  return weight / (height * height);
}

const weight = parseFloat(prompt("Enter your weight in kilograms:"));
const height = parseFloat(prompt("Enter your height in meters:"));

const bmi = calculateBMI(weight, height);

console.log(`With height ${height}m, and weight ${weight}kg, my bmi is ${bmi}`);
```
</details>