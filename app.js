// Ans one
// var city = prompt("Enter your city name:");

//     if (city === "karachi") {
//         alert("Welcome to city of lights");

//     }
//     else {
//         alert("Welcome");
//     }

// Ans two 
//  var gender = prompt("Enter your gender (Male/Female):");

//     if (gender === "male") {
//         alert("Good Morning Sir.");
//     } 
//     else if (gender === "female") {
//         alert("Good Morning Ma'am.");
//     } 
//     else {
//         alert("Please enter a valid gender.");
//     }
 
// Ans three 
//   var color = prompt("Enter traffic signal color (Red, Yellow, Green):");

//     if (color === "red") {
//         alert("Must Stop");
//     } 
//     else if (color === "yellow") {
//         alert("Ready to move");
//     } 
//     else if (color=== "green") {
//         alert("Move now");
//     } 
//     else {
//        alert("Invalid signal color");
//     }

// Ans four
//  var fuel = +prompt("Enter remaining fuel in litres:");

//     if (fuel < 0.25) {
//         alert("Please refill the fuel in your car");
//     } else {
//         alert("Good to go");
//     }

// Ans Five
// var a = 4;

// if (++a === 5){
//     alert("given condition for variable a is true");
// }
// var b = 82;

// if (b++ === 83){
//     alert("given condition for variable b is true");
// }
// var c = 12;

// if (c++ === 13){
//     alert("condition 1 is true");
// }

// if (c === 13){
//     alert("condition 2 is true");
// }

// if (++c < 14){
//     alert("condition 3 is true");
// }

// if (c === 14){
//     alert("condition 4 is true");
// }
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost){
//     alert("The cost equals");
// }
// if ("car" < "cat"){
//     alert("cat is smaller than car");
// }
// chapter arrays 
// ans one 
// var studentNames = [];

// Ans six
//   var totalMarks = +prompt("Enter Total Marks:");
//     var sub1 = +prompt("Enter Marks of Subject 1:");
//     var sub2 = +prompt("Enter Marks of Subject 2:");
//     var sub3 = +prompt("Enter Marks of Subject 3:");

//     var obtainedMarks = sub1 + sub2 + sub3;
//     var percentage = (obtainedMarks / totalMarks) * 100;

//     var grade, remarks;

//     if (percentage >= 80) {
//         grade = "A-one";
//         remarks = "Excellent";
//     }
//     else if (percentage >= 70) {
//         grade = "A";
//         remarks = "Good";
//     }
//     else if (percentage >= 60) {
//         grade = "B";
//         remarks = "You need to improve";
//     }
//     else {
//         grade = "Fail";
//         remarks = "Sorry";
//     }

//     document.write("<h2>Marks Sheet</h2>");
//     document.write("Total Marks: " + totalMarks + "<br>");
//     document.write("Marks Obtained: " + obtainedMarks + "<br>");
//     document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
//     document.write("Grade: " + grade + "<br>");
//     document.write("Remarks: " + remarks);

// Ans seven 
//  var secretNumber = 9; 
//     var guess = +prompt("Guess the secret number (1 to 10):");

//     if (guess === secretNumber) {
//         alert("Bingo! Correct answer");
//     }
//     else if (guess + 1 === secretNumber) {
//         alert("Close enough to the correct answer");
//     }
//     else {
//         alert("Wrong guess. Try again!");
//     } 

// Ans eighth 
//   var number = +prompt("Enter a number:");

//     if (number % 3 === 0) {
//         alert(number + " is divisible by 3");
//     } else {
//         alert(number + " is not divisible by 3");
//     }

// Ans Nine 
//  var number = +prompt("Enter a number:");

//     if (number % 2 === 0) {
//         alert(number + " is an Even number");
//     } else {
//         alert(number + " is an Odd number");
//     }

// Ans ten 
// var temperature = +prompt("Enter temperature:");

//     if (temperature > 40) {
//         alert("It is too hot outside.");
//     }
//     else if (temperature > 30) {
//         alert("The Weather today is Normal.");
//     }
//     else if (temperature > 20) {
//         alert("Today's Weather is cool.");
//     }
//     else if (temperature > 10) {
//         alert("OMG! Today's weather is so Cool.");
//     }
//     else {
        // alert("please enter valid temprature.");
    // } 

    // Ans eleven
    
// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// var operation = prompt("Enter operation (+, -, *, /, %):");

// var result;

// if (operation == "+") {
//     result = num1 + num2;
// }
// else if (operation == "-") {
//     result = num1 - num2;
// }
// else if (operation == "*") {
//     result = num1 * num2;
// }
// else if (operation == "/") {
//     if (num2 != 0) {
//         result = num1 / num2;
//     }
//     else {
//         result = "Cannot divide by zero";
//     }
// }
// else if (operation == "%") {
//     result = num1 % num2;
// }
// else {
//     result = "Invalid operation";
// }

// alert("Result: " + result);

///////////////////////////Cpmlete//////////////////////////////////////////////////

// Chap 2

// Ans one 

// var character = prompt("Enter a character:");

// var result;

// if (character >= "0" && character <= "9") {
//     result = "The input is a number";
// }
// ans two 
// var studentNames = new Array();

// else if (character >= "A" && character <= "Z") {
//     result = "The input is an uppercase letter";
// }

// else if (character >= "a" && character <= "z") {
//     result = "The input is a lowercase letter";
// }

// else {
//     result = "The input is not a number or an alphabet";
// }

// alert(result);

// Ans two 

// var num1 = prompt("Enter first integer:");
// var num2 = prompt("Enter second integer:");

// var result;


// if (isNaN(num1) || isNaN(num2) || num1 == "" || num2 == "") {
//     result = "Invalid input. Please enter numbers only.";
// }
// else {
//     num1 = Number(num1);
//     num2 = Number(num2);

    
//     if (num1 > num2) {
//         result = num1 + " is larger";
//     }
//     else if (num2 > num1) {
//         result = num2 + " is larger";
//     }
//     else {
//         result = "Both integers are equal";
//     }
// }

// alert(result); 

// Ans Three 

// var number = prompt("Enter a number:");

// var result;

// if (isNaN(number) || number == "") {
//     result = "Invalid input. Please enter a number.";
// }
// else {
//     number = Number(number);

//     if (number > 0) {
//         result = "The number is positive";
//     }
//     else if (number < 0) {
//         result = "The number is negative";
//     }
//     else if (number == 0) {
//         result = "The number is zero";
//     }
// }

// alert(result);

// Ans four 

// var character = prompt("Enter a character:");

// var result;

// if (character.length != 1) {
//     result = false;
// }
// else {
//     character = character;

//     if (character == "a" || character == "e" || character == "i" || character == "o" || character == "u") {
//         result = true;
//     }
//     else {
//         result = false;
//     }
// }
// ans three 
// var fruits = ["Apple", "Banana", "Orange", "Mango"];

// alert(result); 
// ans four
// var numbers = [1, 2, 3, 4, 5];

// Ans five 
// ans five 
// var flags = [true, false, true, false];

// var correctPassword = "12345";
// ans six
// var mixedArray = ["Hello", 42, true, null, undefined];

// var userPassword = prompt("Enter your password:");
// ans seven 
// var qualifications = ["SSC","HSC","BCS","BS","BCOM","MS","M. Phil.","PhD"];

// var result;
// document.write("<h2>Qualifications:</h2>");
// document.write("1) " + qualifications[0] + "<br>");
// document.write("2) " + qualifications[1] + "<br>");
// document.write("3) " + qualifications[2] + "<br>");
// document.write("4) " + qualifications[3] + "<br>");
// document.write("5) " + qualifications[4] + "<br>");
// document.write("6) " + qualifications[5] + "<br>");
// document.write("7) " + qualifications[6] + "<br>");
// document.write("8) " + qualifications[7] + "<br>");

// if (userPassword == "") {
//     result = "Please enter your password";
// }

// else if (userPassword == correctPassword) {
//     result = "Correct! The password you entered matches the original password";
// }
// else {
//     result = "Incorrect password";
// }

// alert(result);

// Ans six 
// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// }
// else {
//     greeting = "Good evening";
// }

// alert(greeting);

// Ans seven 
// var time = prompt("Enter time in 24 hour format (e.g. 1900):");

// var result;

// if (isNaN(time) || time == "") {
//     result = "Invalid input";
// }
// else {
//     time = Number(time);

//     if (time >= 0 && time < 1200) {
//         var hour = (time / 100);

//         if (hour == 0) {
//             hour = 12;
//         }

//         result = hour + " AM";
//     }
//     else if (time >= 1200 && time < 2400) {
//         var hour =(time / 100);

//         if (hour > 12) {
//             hour = hour - 12;
//         }

//         result = hour + " PM";
//     }
//     else {
//         result = "Invalid time";
//     }
// }
// alert(result);

///////////////////////////Cpmlete////////////////////////////////////////////////// 

// Chap 3 
// Ans one 
// var city = "Karachi";

// if (city == "Karachi") {
//     console.log("The City Of Lights");
// }

// // Ans two 
// var x = 10;
// var y = 10;
// var z;

// if (x === y) {
//     z = prompt("Enter value of z:");
//     console.log(z);
// }

// Ans three 
// var ZipCode = prompt("Enter Zip Code:");

// if (ZipCode === "10010") {
//     alert("Karachi");
// }
// else {
//     alert("Please write correct city");
// }

// Ans four 
// var x = 1;
// if (x === 1) {
//     x = 5;
// }
// console.log(x);
// ans eight 
// var studentNames = ["Ali", "Ahmed", "Sara"];
// var scores = [420, 380, 450];
// var totalMarks = 500;

//////////////////////Complete///////////////////////
// document.write("Score of " + studentNames[0] + " is " + scores[0] + ". Percentage: " + (scores[0] / totalMarks * 100) + "%<br>");
// document.write("Score of " + studentNames[1] + " is " + scores[1] + ". Percentage: " + (scores[1] / totalMarks * 100) + "%<br>");
// document.write("Score of " + studentNames[2] + " is " + scores[2] + ". Percentage: " + (scores[2] / totalMarks * 100) + "%");

// Chap 4 
// // Ans one 
// if (x !== y) {
//     console.log("Values are not equal");
// }
// ans nine

// Ans two 
// var x = 10;
// var y = 5;
// var colors = ["Red", "Green", "Blue"];

// if (x >= y) {
//     console.log("x is greater than or equal to y");
// }
// document.write("<b>Initial Array:</b> " + colors + "<br><br>");

// Ans three 
// var x = 5;
// var beginColor = prompt("Enter a color to add at the beginning:");
// colors.unshift(beginColor);
// document.write("<b>After adding color at beginning:</b> " + colors + "<br><br>");

// if (x !== 10) {
//     x = 20;
// }
// var endColor = prompt("Enter a color to add at the end:");
// colors.push(endColor);
// document.write("<b>After adding color at end:</b> " + colors + "<br><br>");

// console.log(x);
// var color1 = prompt("Enter first color to add at the beginning:");
// var color2 = prompt("Enter second color to add at the beginning:");
// colors.unshift(color1, color2);
// document.write("<b>After adding two more colors at beginning:</b> " + colors + "<br><br>");

// Ans four 
// var number = 10;
// colors.shift();
// document.write("<b>After deleting first color:</b> " + colors + "<br><br>");

// if (number !== 5) {
//     alert("Congratulations");
// }
// colors.pop();
// document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

// Ans five 
// var firstName = prompt("Enter your first name:");
// var addIndex = +prompt("Enter the index where you want to add a color:");
// var addColor = prompt("Enter the color name:");
// colors.splice(addIndex, 0, addColor);
// document.write("<b>After adding color at index " + addIndex + ":</b> " + colors + "<br><br>");

// if (firstName !== "Areeba") {
//     alert("No match");
// }
// else if (firstName == "Areeba") {
//     alert("Good");
// }
// var deleteIndex = +prompt("Enter the index from where you want to delete color(s):");
// var deleteCount = +prompt("How many colors do you want to delete?");
// colors.splice(deleteIndex, deleteCount);
// document.write("<b>After deleting color(s):</b> " + colors);

///////////////////COMPLETE /////////////////////////
// ans ten  

// Chap 5
// Ans one 
// var x = 10;
// var y = 5;
// var scores = [320, 230, 480, 120];

// if (x >= y) {
//     alert("x is greater than or equal to y");
// }
// else {
//     alert("x is less than y");
// }
// document.write("<b>Scores of Students:</b> " + scores + "<br><br>");

// Ans two 
// var marks = prompt("Enter your total marks:");
// var totalMarks = 500;
// var percentage;
// var grade;
// scores.sort(function(a, b) {
//     return a - b;
// });

// marks = Number(marks);
// document.write("<b>Ordered Scores of Students:</b> " + scores);

// percentage = (marks / totalMarks) * 100;
// ans eleven 

// if (percentage >= 80) {
//     grade = "A";
// }
// else if (percentage >= 60) {
//     grade = "B";
// }
// else if (percentage >= 40) {
//     grade = "C";
// }
// else {
//     grade = "Fail";
// }
// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// alert(
//     "MARKSHEET\n" +
//     "Total Marks: " + totalMarks + "\n" +
//     "Obtained Marks: " + marks + "\n" +
//     "Percentage: " + percentage + "%\n" +
//     "Grade: " + grade
// ); 
 
// Ans three 
// var a =10
// if (a === 10) {
//     alert("a is 10");
// } else {
//     alert("The correct value of a is " + a);
// }
// var selectedCities = cities.slice(1, 4);

// Ans four
// var city = prompt("Enter your city:");

// if (city === "Karachi") {
//     alert("It is Karachi.");
// } 
// else if (city === "Lahore") {
//     alert("It is Lahore.");
// } 
// else {
//     alert("This city is not Karachi or Lahore.");
// }

///////////////////////COMPLETE/////////////////////////
// document.write("<b>Cities List:</b> " + cities + "<br><br>");
// document.write("<b>Selected Cities List:</b> " + selectedCities);

// Chap 6/
// Ans one 
// var a = 5;
// var b = 5;
// var c = 10;
// var d = 10;
// ans twelve

// if (a === b && c === d) {
//     alert("Both conditions are true");
// }
// var arr = ["This", "is", "my", "cat"];

// Ans two 
// var a = 5;
// var b = 5;
// var c = 10;
// var d = 20;
// document.write("<b>Array:</b><br>");
// document.write(arr + "<br><br>");

// if (a == b || c != d) {
//     alert("Condition is true");
// }
// var result = arr.join(" ");
// document.write("<b>String:</b><br>");
// document.write(result);

// Ans three 
// var name = prompt("Enter your name:");
// var age = prompt("Enter your age:");
// ans thirteen

// if ((name == "Hamza" || name == "Arsalan") && age < 60) {
//     alert("Condition is true");
// }
// var queue = [];

// Ans four 
// var num1 = +prompt("Enter a number:");
// var num2 =  +prompt("Enter a number:");
// queue.push("Apple");
// queue.push("Banana");
// queue.push("Orange");
// queue.push("Mango");

// if (num1 < num2 || num1 > num2) {
//     alert("The first number is not equal to the second number.");
// }
// document.write("Array: " + queue + "<br><br>");

// Ans five 
// var firstName = "Areeba";
// var lastName = "Rasheed";
// document.write("Removed value: " + queue.shift() + "<br>");
// document.write("Removed value: " + queue.shift() + "<br>");
// document.write("Removed value: " + queue.shift() + "<br>");
// document.write("Removed value: " + queue.shift());

// var userFirstName = prompt("Enter your first name:");
// var userLastName = prompt("Enter your last name:");
// ans fourteeen 

// if (userFirstName == firstName && userLastName == lastName) {
//     alert("Your name matches!");
// } else {
//     alert("Name does not match.");
// }
// var queue = [];

///////////////////////COMPLETE///////////////////
// queue.push("Apple");
// queue.push("Banana");
// queue.push("Orange");
// queue.push("Mango");

// Chap 7
// Ans one 
// var password = prompt("Enter your password:");
// document.write("Array: " + queue + "<br><br>");

// if (password !== "") {
//     if (password.length <= 5) {
//         alert("Password must be greater than 5 numbers");
//     } else {
//         alert("OK");
//     }
// }
// document.write("Removed value: " + queue.shift() + "<br>");
// document.write("Removed value: " + queue.shift() + "<br>");
// document.write("Removed value: " + queue.shift() + "<br>");
// document.write("Removed value: " + queue.shift());

// Ans two 
// var a = 1;
// var c = "Max";
// ans fifteen

// if (a === 1) {
//     if (c === "Max") {
//         alert("OK");
//     }
// }
// var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// Ans three 
// var a = 1;
// var c = "Max";
// document.write("<select>");

// if (a == 1 && c == "Max") {
//     alert("OK");
// for (var i = 0; i < manufacturers.length; i++) {
//     document.write("<option>" + manufacturers[i] + "</option>");
// }

// Ans four 
// var a = 10;
// var b = 10;

// if (a == b) {
//     if (a <= b) {
//         alert("Test passed");
//     }
// } 

///////////////////////COMPLETE ////////////////////
