
// TODO: Create a multiline string using template literals

let studentName = "Khanya";
let course = "Web Development";

let introduction = `
Hello, my name is ${studentName}.
I am studying ${course}.
I am learning modern JavaScript.
`;

console.log(introduction);


// TODO: Create a function that uses template literals for HTML generation

function createStudentCard(name, course) {
    return `
        <div>
            <h2>${name}</h2>
            <p>Course: ${course}</p>
        </div>
    `;
}

let studentCard = createStudentCard("Khanya", "Web Development");

console.log(studentCard);


// TODO: Convert regular functions to arrow functions

const greet = (name) => {
    return `Hello ${name}, welcome to JavaScript!`;
};

const addNumbers = (num1, num2) => {
    return num1 + num2;
};

console.log(greet("Khanya"));
console.log(addNumbers(10, 5));


// TODO: Use arrow functions with array methods

let numbers = [2, 4, 6, 8, 10];

// Multiply each number by 2
let doubledNumbers = numbers.map(number => number * 2);

// Get numbers greater than 5
let filteredNumbers = numbers.filter(number => number > 5);

// Calculate the total of all numbers
let total = numbers.reduce((sum, number) => sum + number, 0);

console.log("Original numbers:", numbers);
console.log("Doubled numbers:", doubledNumbers);
console.log("Numbers greater than 5:", filteredNumbers);
console.log("Total:", total);
