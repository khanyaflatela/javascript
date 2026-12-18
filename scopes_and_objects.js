
// TODO: Create a global variable called globalCount

let globalCount = 10;


// TODO: Create a function that demonstrates local scope

function demonstrateLocalScope() {
    let localCount = 5;

    console.log("Global Count:", globalCount);
    console.log("Local Count:", localCount);
}


// TODO: Create a function that tries to modify both variables

function modifyBothVariables() {
    globalCount = globalCount + 1;

    let localCount = 5;
    localCount = localCount + 1;

    console.log("Modified Global Count:", globalCount);
    console.log("Modified Local Count:", localCount);
}


// TODO: Create a Student constructor function

function Student(firstName, lastName, age, course) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.course = course;
}


// TODO: Create several student instances

let student1 = new Student("Khanya", "Flatela", 23, "Web Development");
let student2 = new Student("Thando", "Mbeki", 22, "Software Development");
let student3 = new Student("Lwazi", "Ndlovu", 24, "Data Analytics");


// TODO: Create an object literal with nested properties

let school = {
    schoolName: "TechZone Academy",
    location: {
        city: "Cape Town",
        province: "Western Cape"
    },
    studentDetails: {
        totalStudents: 30,
        course: "Web Development"
    }
};


// Display results in the console

demonstrateLocalScope();
modifyBothVariables();

console.log(student1);
console.log(student2);
console.log(student3);

console.log(school);
console.log(school.location.city);
