//           GREETING USER

// let userName = prompt("Please enter your name:");
// alert("Hello, " + userName + "! Welcome!");

//           STUDENT GRADE 

// function checkGrade(marks) {
//     if (marks >= 90) {
//         return "A+";
//     } else if (marks >= 80) {
//         return "A";
//     } else if (marks >= 70) {
//         return "B";
//     } else if (marks >= 60) {
//         return "C";
//     }else if (marks >= 50) {
//         return "pass";
//     } else {
//         return "F";
//     }
// }
// checkGrade();
// document.write("Your grade is: " + checkGrade(72));

//          PRINTING EVEN NUMBER 

// for (let i = 1; i <= 50; i++) {
//     if (i % 2 === 0) {
//         document.write(i + "<br>");
//     }
// }

//            REVERSE COUNTING

// let i = 10;
// while (i >= 1) {
//     document.write(i + "<br>");
//     i--;
// }

//            ARRAY OPERATIONS

// let people = ["hashir", "muzammil", "hammad", "ali"];

// Adding a person to the end of the array
// people.push("fatima");

//  Removing the first person from the array
// people.shift();

//  Adding a person at the beginning of the array
// people.unshift("usman");

//  Removing the last person from the array
// people.pop();

// Displaying the final array
// document.write(" ", people);


//              SLICE AND SPLICE

// let num = [10, 20, 30, 40, 50, 60];

// Using slice to create a new array containing 20,30,40

// let sliceArray = num.slice(1, 4);
// console.log("Sliced Array: ", sliceArray);

// Using splice to remove 30 and 40 from original array

// num.splice(2, 2);
// console.log("Array splice: ", num);

//                   OBJECT

//  let student = {
//         name: "hashir",
//         age: 20,
//         city: "karachi",
//         course: "javascript and python",
//     };
//     console.log(student.name, student.city);

//                     ARRAY OF OBJECTS

 let student = [
    {name : "hashir" , marks : 80 },
    {name : "muzammil" , marks : 92 },
    {name : "hammad" , marks : 65 },
    {name : "ali" , marks : 50 },
]; 

// mapping for new array of names
let names = student.map(function(student) {
    return student.name;
});

console.log("Names: ", names);

student.forEach(function(student) {
    console.log("Name: " + student.name + ", Marks: " + student.marks);
});

// function for finding the topper
function findTopper(students) {
    let topper = students[0];
    for (let i = 1; i < students.length; i++) {
        if (students[i].marks > topper.marks) {
            topper = students[i];
        }
    }
    return topper;
}

console.log("Topper: ", findTopper(student));
