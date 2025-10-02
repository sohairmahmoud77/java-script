



// 1-Write a program that allow to user enter number then print it

//  var number =  window.prompt("Enter Number ")
// console.log (number)




// ------------------------------------------------2--------------------------------------------------------//


//2- Write a program that take number from user then print yes if that number can divide by 3 
// and 4 otherwise print no

// var number = + window.prompt("Enter Number ")
// if (number % 3 === 0 && number % 4 === 0) {
//     console.log("yes");
// } else {
//     console.log("no");
// }

// ------------------------3-------------------------------------------------------------------------------//
  

//3- Write a program that allows the user to insert 2 integers then print the max 

// var num1 = window.prompt("Enter the first number:");


// var num2 = window.prompt("Enter the second number:");


// if (num1 > num2) {
//     console.log("Max number is: " + num1);
// } else if (num2 > num1) {
//     console.log("Max number is: " + num2);}



// --------------------------------------------------4--------------------------------------------------//

// 4- Write a program that allows the user to insert an integer then print negative if it is 
// negative number otherwise print positive. 

// var number = window.prompt("Enter an integer:");

// if (number < 0) {
//     console.log("negative");
// } else {
//     console.log("positive");
// }
// ==---------------------------------------------5-------------------------------------------//


// 5-Write a program that take 3 integers from user then print the max element 
// and the min element. 


// var num1 = window.prompt("Enter the first number:");
// var num2 = window.prompt("Enter the second number:");
// var num3 = window.prompt("Enter the third number:");

// var max = Math.max(num1, num2, num3);
// var min = Math.min(num1, num2, num3);


// console.log("Max number is:", max);
// console.log("Min number is:", min);


// -----------------------------------------------6-----------------------------------//
// 6-Write a program that allows the user to insert integer number then 
//  check If a number is oven or odd

// var number = window.prompt("Enter an integer:");
// if (number % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }

//
// --------------------------------7---------------------------------------------------//
//7- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) 
//  then print vowel otherwise print consonant:

// var char = window.prompt("Enter a single character:");

// if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//     console.log("vowel");
// } else {
//     console.log("consonant");
// }


//--------------------------------------------8--------------------------------//


// 8- Write a program that allows user to insert integer then print all numbers between 1 to 
// that’s number


// var number = Number(window.prompt("Enter an integer:"));

// if (number >= 1) {
//     for (let i = 1; i <= number; i++) {
//         console.log(i);
//     }
// } else {
//     console.log("Please enter a number greater than or equal to 1.");
// }

// ----------------------------------------------------9-------------------------------//

//9-Write a program that allows user to insert integer then print a multiplication table up to 12.//

// var number = Number(window.prompt("Enter an integer:"));

// for (var i = 1; i <= 12; i++) {
//     console.log(`${number} x ${i} = ${number * i}`);
// }




// ----------------------------------------------------------10-------------------------------------------------//
// 10-Write a program that allows to user to insert number then print all even numbers 
// between 1 to this number 


// var number = Number(prompt("Enter an integer:"));


// if (number >= 1) {
//     console.log(`Even numbers between 1 and ${number}:`);
//     for (let i = 1; i <= number; i++) {
//         if (i % 2 === 0) {
//             console.log(i);
//         }
//     }
// } else {
//     console.log("Please enter a number greater than or equal to 1.");
// }

// ---------------------------------------------------11--------------------------------//
// 11- Write a program that take two integers then print the power

// var base = Number(prompt("Enter the base number:"));
// var exponent = Number(prompt("Enter the exponent:"));


// var result = Math.pow(base, exponent);


// console.log(base + " ^ " + exponent + " = " + result);

// ---------------------------------------12--------------------------------------------------//

// 12- Write a program to enter marks of five subjects and calculate total, average and 
// percentage. 


// var subject1 = Number(window.prompt("Enter marks for Subject 1:"));
// var subject2 = Number(window.prompt("Enter marks for Subject 2:"));
// var subject3 = Number(window.prompt("Enter marks for Subject 3:"));
// var subject4 = Number(window.prompt("Enter marks for Subject 4:"));
// var subject5 = Number(window.prompt("Enter marks for Subject 5:"));

// var total = subject1 + subject2 + subject3 + subject4 + subject5;

// var average = total / 5;

// var percentage = (total / 500) * 100;
// console.log("Total Marks: " + total);
// console.log("Average Marks: " + average.toFixed(2));
// console.log("Percentage: " + percentage.toFixed(2) + "%");


//----------------------------------------------------13----------------------------//

// 13-Write a program to input month number and print number of days in that 
// month. 

//  var month = Number(window.prompt("Enter month number (1-12):"));

// var days;

// switch (month) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         days = 31;
//         break;
//     case 4: case 6: case 9: case 11:
//         days = 30;
//         break;
//     case 2:
//         days = 28; 
//         break;
//     default:
//         days = 0;  
// }

// if (days === 0) {
//     console.log("Invalid month number");
// } else {
//     console.log("Number of days: " + days);
// }




// ---------------------------------------------14--------------------------------------------------//


//14- Write a program to input marks of five subjects 


// Physics, Chemistry, Biology, Mathematics and Computer 
//   , Find percentage and grade  


// var physics = Number(window.prompt("Enter Physics marks:"));
// var chemistry = Number(window.prompt("Enter Chemistry marks:"));
// var biology = Number(window.prompt("Enter Biology marks:"));
// var math = Number(window.prompt("Enter Mathematics marks:"));
// var computer = Number(window.prompt("Enter Computer marks:"));


// var totalMarks = physics + chemistry + biology + math + computer;
// var percentage = (totalMarks / 500) * 100;


// var grade;

// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }


// console.log("Percentage: " + percentage.toFixed(2) + "%");
// console.log("Grade: " + grade);





// -------------------------------------15--------------------------//


// 15- Write a program to print total number of days in month  

// var month = parseInt(prompt("أدخل رقم الشهر (من 1 إلى 12):"));

// switch (month) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         alert("عدد الأيام: 31 يومًا");
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         alert("عدد الأيام: 30 يومًا");
//         break;

//     case 2:
//         alert("عدد الأيام: 28 أو 29 يومًا (حسب السنة الكبيسة)");
//         break;

//     default:
//         alert("رقم الشهر غير صحيح!");
// }

// -----------------------------------------16---------------------------



// 16- Write a program to check whether an alphabet is vowel or consonant  
// var letter = prompt("أدخل حرفًا واحدًا:").toLowerCase();

// switch (letter) {
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//         alert("الحرف هو Vowel (حرف علة)");
//         break;

//     default:
      
//         if (letter.length === 1 && letter >= 'a' && letter <= 'z') {
//             alert("الحرف هو Consonant (حرف ساكن)");
//         } else {
//             alert("المدخل ليس حرفًا صحيحًا!");
//         }
// }

// --------------------------------------17----------------------


// 17- Write a program to find maximum between two numbers  

// var num1 = parseFloat(prompt("أدخل الرقم الأول:"));
// var num2 = parseFloat(prompt("أدخل الرقم الثاني:"));

// switch (true) {
//     case (num1 > num2):
//         alert("الرقم الأكبر هو: " + num1);
//         break;
//     case (num2 > num1):
//         alert("الرقم الأكبر هو: " + num2);
//         break;
//     default:
//         alert("الرقمان متساويان");
// }

// -----------------------------------------18------------------------

// 18- Write a program to check whether a number is even or odd  


// var number = parseInt(prompt("أدخل عددًا:"));

// if (isNaN(number)) {
//     alert("المدخل ليس رقمًا صحيحًا!");
// } else {
//     switch (number % 2) {
//         case 0:
//             alert("العدد زوجي (Even)");
//             break;
//         case 1:
//         case -1: 
//             alert("العدد فردي (Odd)");
//             break;
//         default:
//             alert("حدث خطأ غير متوقع");
//     }
// }

// ----------------------------------19----------------------------------
// 19- Write a program to check whether a number is positive or negative or zero  

// var number = parseFloat(prompt("أدخل عددًا:"));

// if (isNaN(number)) {
//     alert(" ليس رقمًا صحيحًا!");
// } else {
//     switch (true) {
//         case (number > 0):
//             alert("العدد موجب (Positive)");
//             break;
//         case (number < 0):
//             alert("العدد سالب (Negative)");
//             break;
//         case (number === 0):
//             alert("العدد صفر (Zero)");
//             break;
//         default:
//             alert("حدث خطأ غير متوقع");
//     }
// }
// -------------------------20-----------------------------
// 20- Write a program to create Simple Calculator  

// var num1 = parseFloat(prompt("أدخل الرقم الأول:"));
// var operator = prompt("أدخل العملية (+, -, *, /):");
// var num2 = parseFloat(prompt("أدخل الرقم الثاني:"));

// if (isNaN(num1) || isNaN(num2)) {
//     alert("أحد الارقام ليس رقمًا صحيحًا!");
// } else {
//     switch (operator) {
//         case '+':
//             alert(`النتيجة: ${num1 + num2}`);
//             break;
//         case '-':
//             alert(`النتيجة: ${num1 - num2}`);
//             break;
//         case '*':
//             alert(`النتيجة: ${num1 * num2}`);
//             break;
//         case '/':
//             if (num2 === 0) {
//                 alert("لا يمكن القسمة على صفر!");
//             } else {
//                 alert(`النتيجة: ${num1 / num2}`);
//             }
//             break;
//         default:
//             alert("عملية غير صحيحة! استخدم + أو - أو * أو /");
//     }
// }



