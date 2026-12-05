const numbersStorageKey = 'persisted-addition:numbers';

function updateNumbers(storage, newNumber) {
    const savedNumbers = storage.getItem(numbersStorageKey);
    let numbers = [];

    if (savedNumbers !== null) {
        try {
            const parsedNumbers = JSON.parse(savedNumbers);
            if (Array.isArray(parsedNumbers) && parsedNumbers.every(Number.isSafeInteger)) {
                numbers = parsedNumbers;
            }
        } catch {
            // An invalid JSON value can be replaced when a number is added.
        }
    }

    if (newNumber !== undefined) {
        numbers.push(newNumber);
        storage.setItem(numbersStorageKey, JSON.stringify(numbers));
    }

    const sum = numbers.reduce((total, number) => total + number, 0);
    return { numbers, sum };
}

// The HTML page loads this as a classic script and Jest imports the function.
if (typeof module !== 'undefined') {
    module.exports = { updateNumbers };
}
