
 // TODO: Create a function called ‘multiply’ that will take in 3 parameter andmultiplyall 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(num1, num2, num3) {
    return num1 * num2 * num3;
}


// TODO: Create a function expression called ‘convertToSeconds’ that takes inanumber of minutes as an argument and returns the amount in seconds. ***Donotuse a console.log() inside of the function***
const convertToSeconds = function(minutes) {
    return minutes * 60;
};


// TODO: Create a function called fahrenheitToCelsius that takes the temperatureasan parameter and returns the equivalent temperature in Celsius. ***Do not useaconsole.log() inside of the function***
function fahrenheitToCelsius(fahrenheit) {
    let celsius = (fahrenheit - 32) * 5 / 9;
    return celsius;
}


// TODO: Create a function that takes a string as a parameter and returns thereverseof the string. ***Do not use a console.log() inside of the function ***
function reverseString(word) {
    return word.split("").reverse().join("");
}


// TODO: Create a function that takes in a string and returns the number of Vowelsinthe sentence. E.g. countVowels(‘Javascript’) //output =3 ***Do not useaconsole.log() inside of the function***
function countVowels(sentence) {
    let count = 0;

    for (let letter of sentence.toLowerCase()) {
        if ("aeio".includes(letter)) {
            count++;
        }
    }

    return count;
}


// TODO: Create a “isPrime” function that takes a number as a parameter andreturnstrue if the number is prime, and false otherwise. Make sure to test your codewith4numbers
function isPrime(number) {
    if (number <= 1) {
        return false;
    }

    for (let i = 2; i <= number / 2; i++) {
        if (number % i == 0) {
            return false;
        }
    }

    return true;
}


//////////////////// Test
console.log(multiply(2, 3, 4));

console.log(convertToSeconds(5));

console.log(fahrenheitToCelsius(100));

console.log(reverseString("Hello"));

console.log(countVowels("Javascript"));

console.log(isPrime(7));
console.log(isPrime(10));
console.log(isPrime(13));
console.log(isPrime(20));
