# JS-Assignment

Solutions for CSE 106 - Fundamentals of Web Design, Assignment 4.
All solutions use `prompt()` for input and `alert()` for output.

---

## Question 1: Digit Gatekeeper (`question1.js`)
**Approach:** Iterate through every integer from L to R. For each, check three conditions: divisibility by K, no zero digit, and whether the digit sum is a prime. Used a helper `isPrime()` with trial division up to √n.
**Time Complexity:** O((R - L) × digits × √digitSum) ≈ O(R - L)

---

## Question 2: Roll-Seed Lock (`question2.js`)
**Approach:** Simulate exactly 3 transformation steps on N using the even/odd rule with seed. After the loop, check if the result is a 3-digit number whose middle digit equals seed.
**Time Complexity:** O(1) — fixed 3 iterations

---

## Question 3: Mirror Corridor (`question3.js`)
**Approach:** Increment X from 0 to 100000. For each X, check if N+X is both a palindrome (string reversal comparison) and divisible by K. Return the first X that satisfies both, or -1 if none found.
**Time Complexity:** O(100000 × digits) ≈ O(1) bounded search

---

## Question 4: Fare Calculator (`question4.js`)
**Approach:** Apply each fare rule sequentially: base fare, late penalty, distance surcharge, seed adjustment (odd subtracts, even adds), then round up to nearest multiple of 5 using modulo arithmetic.
**Time Complexity:** O(1)

---

## Question 5: Skipping Numbers (`question5.js`)
**Approach:** Increment m one by one, adding m to the running sum only if m is not divisible by (seed + 2). Stop as soon as the sum reaches at least N. Output both m and the sum.
**Time Complexity:** O(m) where m is the answer — at most O(N) in the worst case

---

## Question 6: Contest Score Judge (`question6.js`)
**Approach:** Compute raw score as 3a + b - 2c. Clamp to 0 if negative. Subtract 10 if total submissions exceed 50. Compare final score against threshold 60 for PASS/FAIL.
**Time Complexity:** O(1)

---

## Repository Structure
```
JS-Assignment/
├── question1.js   # Digit Gatekeeper
├── question2.js   # Roll-Seed Lock
├── question3.js   # Mirror Corridor
├── question4.js   # Fare Calculator
├── question5.js   # Skipping Numbers
├── question6.js   # Contest Score Judge
└── README.md
```
