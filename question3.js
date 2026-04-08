// Question 3: Mirror Corridor
// Find smallest non-negative X such that N+X is a palindrome AND divisible by K.
// If no such X in range [0, 100000], print -1.

function isPalindrome(n) {
  let s = String(n);
  return s === s.split('').reverse().join('');
}

let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

let result = -1;

for (let X = 0; X <= 100000; X++) {
  let val = N + X;
  if (isPalindrome(val) && val % K === 0) {
    result = X;
    break;
  }
}

alert(result);
