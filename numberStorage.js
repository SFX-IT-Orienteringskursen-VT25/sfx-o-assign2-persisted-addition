export function getNumbersAndSum(storage, numberToAdd) {
const saved = storage.getItem('enteredNumbers');
let numbers;

if (saved === null) {
numbers = [];
} else {
numbers = JSON.parse(saved);
}

if (numberToAdd !== undefined) {
numbers.push(numberToAdd);
const numbersAsText = JSON.stringify(numbers);
storage.setItem('enteredNumbers', numbersAsText);
}

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
sum = sum + numbers[i];
}

return { numbers: numbers, sum: sum };
}