// Question 5: Skipping Numbers
// Find smallest positive integer m such that sum of all numbers 1..m
// NOT divisible by (seed+2) is at least N.
// Print both m and the computed sum.

let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let divisor = seed + 2;
let sum = 0;
let m = 0;

while (sum < N) {
  m++;
  if (m % divisor !== 0) {
    sum += m;
  }
}

alert(m + " " + sum);
