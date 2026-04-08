// Question 2: Roll-Seed Lock
// Apply 3 transformation steps based on even/odd rule using seed.
// Print YES + final number if result is 3-digit and middle digit equals seed, else NO.

let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let current = N;

for (let i = 0; i < 3; i++) {
  if (current % 2 === 0) {
    current = current / 2 + seed;
  } else {
    current = current * 3 - seed;
  }
}

let finalNum = current;
let middleDigit = Math.floor(finalNum / 10) % 10;

if (finalNum >= 100 && finalNum <= 999 && middleDigit === seed) {
  alert("YES, " + finalNum);
} else {
  alert("NO");
}
