
// TODO: Create a function that validates user input

function validateUserInput(input) {
    try {
        if (typeof input !== "string") {
            throw new TypeError("Input must be a string");
        }

        if (input.trim() === "") {
            throw new Error("Input cannot be empty");
        }

        if (input.length < 3) {
            throw new Error("Input must have at least 3 characters");
        }

        return "Input is valid";

    } catch (error) {
        return error.message;
    }
}


// TODO: Create a function that demonstrates multiple error types

function demonstrateErrors() {

    try {
        let age = -5;

        if (age < 0) {
            throw new RangeError("Age cannot be negative");
        }

    } catch (error) {
        console.log("Range Error:", error.message);
    }

    try {
        let name = null;
        console.log(name.toUpperCase());

    } catch (error) {
        console.log("Type Error:", error.message);
    }

    try {
        throw new Error("Something went wrong");

    } catch (error) {
        console.log("Custom Error:", error.message);
    }
}


// TODO: Create a collection of helper functions for string manipulation

function capitalizeString(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function reverseString(text) {
    return text.split("").reverse().join("");
}

function countCharacters(text) {
    return text.length;
}


// TODO: Create helper functions for array operations

function findLargest(numbers) {
    let largest = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }

    return largest;
}

function sumArray(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total;
}

function removeDuplicates(numbers) {
    let newArray = [];

    for (let i = 0; i < numbers.length; i++) {
        if (!newArray.includes(numbers[i])) {
            newArray.push(numbers[i]);
        }
    }

    return newArray;
}


// Testing the functions

console.log(validateUserInput("Khanya"));
console.log(validateUserInput(""));

demonstrateErrors();

console.log(capitalizeString("javascript"));
console.log(reverseString("TechZone"));
console.log(countCharacters("Khanya"));

let numbers = [10, 5, 20, 10, 30, 5];

console.log("Largest number:", findLargest(numbers));
console.log("Array total:", sumArray(numbers));
console.log("Without duplicates:", removeDuplicates(numbers));
