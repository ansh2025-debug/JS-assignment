// Question 6: Contest Score Judge
// Compute contest score: 3a + b - 2c
// Apply rules: clamp to 0 if negative, subtract 10 if total questions > 50.
// Output score and PASS/FAIL status.

let a = parseInt(prompt("Enter correct answers (a):"));
let b = parseInt(prompt("Enter partially correct answers (b):"));
let c = parseInt(prompt("Enter wrong answers (c):"));

let score = 3 * a + b - 2 * c;

if (score < 0) {
  score = 0;
}

if (a + b + c > 50) {
  score -= 10;
}

let status = score >= 60 ? "PASS" : "FAIL";

alert(score + ", " + status);
