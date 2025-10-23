//QUESTION NO 1--------------------------------------
 // Take input from user
    var num = +prompt("Enter a positive integer:");

    // Display results
    document.write("<b>Number:</b> " + num + "<br>");
    document.write("<b>Round off value:</b> " + Math.round(num) + "<br>");
    document.write("<b>Floor value:</b> " + Math.floor(num) + "<br>");
    document.write("<b>Ceil value:</b> " + Math.ceil(num) + "<br>");
 //QUESTION NO 2-------------------------------------
   var num = +prompt("Enter a negative floating point number:");

    document.write("<b>Number:</b> " + num + "<br>");
    document.write("<b>Round off value:</b> " + Math.round(num) + "<br>");
    document.write("<b>Floor value:</b> " + Math.floor(num) + "<br>");
    document.write("<b>Ceil value:</b> " + Math.ceil(num) + "<br>");
  
//QUESTION NO 3-------------------------------------
var num = +prompt("Enter a number (positive or negative):");
    var absoluteValue = Math.abs(num);

    document.write("<b>Number:</b> " + num + "<br>");
    document.write("<b>Absolute value:</b> " + absoluteValue + "<br>");
//QUESTION NO 4--------------------------------------
var dice = Math.floor(Math.random() * 6) + 1;

    document.write("<b>Random dice value:</b>" + dice ); 
    
//QUESTION NO 5-------------------------------------------
 var toss = Math.floor(Math.random() * 2); // 0 or 1

    if (toss === 0) {
      document.write("<b>Random Coin Value:</b> Heads<br>");
    } else {
      document.write("<b>Random Coin Value:</b> Tails<br>");
      
    }
//QUESTION NO 6-------------------------------------------
 var randomNum = Math.floor(Math.random() * 100) + 1;
    document.write("<b>Random Number:</b> " + randomNum);
  
//QUESTION NO 7-------------------------------------------
   var weight = prompt("Enter your weight in kilograms:");
    var parsedWeight = parseFloat(weight);

    document.write("<b>The weight of user is:</b> " + parsedWeight + " kilograms<br>");
//QUESTION NO 8-------------------------------------------
 var secretNumber = Math.floor(Math.random() * 10) + 1;
    var userGuess = +prompt("Guess a number between 1 and 10:");

    if (userGuess === secretNumber) {
      document.write("<b>Bingo! Correct answer 🎉</b><br>");
    } else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber) {
      document.write("<b>Close enough to the correct answer!</b><br>");
    } else {
      document.write("<b>Sorry! The correct number was:</b><br> " + secretNumber);
    }

