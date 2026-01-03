// 1. Write a function that displays current date & time in your browser.

function showDateTime() {
  var now = new Date();

  var date = now.toDateString();
  var time = now.toLocaleTimeString();

  document.write("Current Date: " + date + "<br>");
  document.write("Current Time: " + time);
}

showDateTime();

// 2. Write a function that takes first & last name and then it
// greets the user using his full name.

function greetUser(firstName, lastName) {
    var fullName = firstName + " " + lastName;
    alert("Hello, " + fullName + "!");
}


greetUser("Ali", "Khan");

// 3. Write a function that adds two numbers (input by user)
// and returns the sum of two numbers.

function addTwoNumbers() {
  
    var num1 = parseFloat(prompt("Enter first number:"));
    var num2 = parseFloat(prompt("Enter second number:"));


    var sum = num1 + num2;

    return sum;
}


var result = addTwoNumbers();
alert("The sum is: " + result);

// 4. Calculator:
// Write a function that takes three arguments num1, num2
// & operator & compute the desired operation. Return and
// show the desired result in your browser.

function calculator(num1, num2, operator) {
    var result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        if (num2 !== 0) {
            result = num1 / num2;
        } else {
            return "Error: Division by zero!";
        }
    } else if (operator === "%") {
        result = num1 % num2;
    } else {
        return "Invalid operator!";
    }

    return result;
}


var number1 = parseFloat(prompt("Enter first number:"));
var number2 = parseFloat(prompt("Enter second number:"));
var op = prompt("Enter operator (+, -, *, /, %):");

var output = calculator(number1, number2, op);
document.write("Result: " + output);

// 5. Write a function that squares its argument.

function square(number) {
    return number * number;
}

var num = parseFloat(prompt("Enter a number:"));
alert("The square of " + num + " is: " + square(num));


// 6. Write a function that computes factorial of a number.

function factorial(n) {
    if (n < 0) return "Factorial not defined for negative numbers";
    
    var fact = 1;
    for (var i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

var num = parseInt(prompt("Enter a number:"));
alert("Factorial of " + num + " is: " + factorial(num));

// 7. Write a function that take start and end number as inputs
// & display counting in your browser.

function displayCounting(start, end) {
    var output = "";
    for (var i = start; i <= end; i++) {
        output += i + " ";
    }
    document.write("Counting: " + output);
}


var startNum = parseInt(prompt("Enter start number:"));
var endNum = parseInt(prompt("Enter end number:"));
displayCounting(startNum, endNum);

// 8. Write a nested function that computes hypotenuse of a
// right angle triangle.
// Hypotenuse2 = Base2 + Perpendicular2

// function | JAVASCRIPT

// Take base and perpendicular as inputs.
// Outer function : calculateHypotenuse()
// Inner function: calculateSquare()

function calculateHypotenuse(base, perpendicular) {
  
    function calculateSquare(number) {
        return number * number;
    }


    var hypotenuse = Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
    return hypotenuse;
}


var base = parseFloat(prompt("Enter the base of the triangle:"));
var perpendicular = parseFloat(prompt("Enter the perpendicular of the triangle:"));
var hyp = calculateHypotenuse(base, perpendicular);
alert("The hypotenuse is: " + hyp);

// 9. Write a function that calculates the area of a rectangle.
// A = width * height
// Pass width and height in following manner:

// i. Arguments as value
// ii. Arguments as variables


function rectangleAreaValue(width, height) {
    return width * height;
}
alert("Area (using values): " + rectangleAreaValue(5, 10)); // example values


function rectangleAreaVariable(width, height) {
    return width * height;
}

var w = parseFloat(prompt("Enter width:"));
var h = parseFloat(prompt("Enter height:"));
alert("Area (using variables): " + rectangleAreaVariable(w, h));

// 10. Write a JavaScript function that checks whether a passed
// string is palindrome or not?
// A palindrome is word, phrase, or sequence that reads the same backward as
// forward, e.g., madam.

function isPalindrome(str) {

    var cleanStr = str.replace(/\s+/g, '').toLowerCase();
    

    var reversedStr = cleanStr.split('').reverse().join('');
    

    if (cleanStr === reversedStr) {
        return true;
    } else {
        return false;
    }
}


var word = prompt("Enter a string to check palindrome:");
if (isPalindrome(word)) {
    alert("'" + word + "' is a palindrome.");
} else {
    alert("'" + word + "' is not a palindrome.");
}

// 11. Write a JavaScript function that accepts a string as a
// parameter and converts the first letter of each word of the
// string in upper case.
// EXAMPLE STRING : 'the quick brown fox'
// EXPECTED OUTPUT : 'The Quick Brown Fox'

function capitalizeWords(str) {
    var words = str.split(" "); 
    for (var i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(" "); 
}


var inputStr = prompt("Enter a string:");
var outputStr = capitalizeWords(inputStr);
alert("Output: " + outputStr);

// 12. Write a JavaScript function that accepts a string as a
// parameter and find the longest word within the string.
// EXAMPLE STRING : 'Web Development Tutorial'
// EXPECTED OUTPUT : 'Development'

function findLongestWord(str) {
    var words = str.split(" "); // Split string into words
    var longestWord = "";

    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }

    return longestWord;
}


var inputStr = prompt("Enter a string:");
var longest = findLongestWord(inputStr);
alert("The longest word is: " + longest);

// 13. Write a JavaScript function that accepts two arguments, a
// string and a letter and the function will count the number of

// function | JAVASCRIPT

// occurrences of the specified letter within the string.
// Sample arguments : 'JSResourceS.com', 'o'

function countLetterOccurrences(str, letter) {
    var count = 0;
    // Loop through each character in the string
    for (var i = 0; i < str.length; i++) {
        if (str[i].toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}


var inputStr = prompt("Enter a string:");
var inputLetter = prompt("Enter the letter to count:");
var result = countLetterOccurrences(inputStr, inputLetter);
alert("The letter '" + inputLetter + "' occurs " + result + " times in the string.");

// 14. The Geometrizer
// Create 2 functions that calculate properties of a circle, using
// the definitions here.
// Create a function called calcCircumference:
// • Pass the radius to the function.
// • Calculate the circumference based on the radius, and output
// "The circumference is NN".
// Create a function called calcArea:
// • Pass the radius to the function.
// • Calculate the area based on the radius, and output "The area
// is NN".

// Circumference of circle = 2πr
// Area of circle = πr2


function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    document.write("The circumference is: " + circumference.toFixed(2) + "<br>");
}


function calcArea(radius) {
    var area = Math.PI * radius * radius;
    document.write("The area is: " + area.toFixed(2) + "<br>");
}


var r = parseFloat(prompt("Enter the radius of the circle:"));
calcCircumference(r);
calcArea(r);

