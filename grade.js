
// grade.js - grade for a score from 0 to 100

const score = 100;
let grade;

// Determine the grade
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 51) {
  grade = "D";
} else {
  grade = "F";
}

// Check if student passed
const result = score >= 51 ? "passed" : "not passed";

// Print a message using switch
switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Very good!");
    break;
  case "C":
    console.log("Good job!");
    break;
  case "D":
    console.log("You passed!");
    break;
  case "F":
    console.log("You need to try again.");
    break;
  default:
    console.log("Invalid grade.");
}

console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);
