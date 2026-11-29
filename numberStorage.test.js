import { getNumbersAndSum } from './numberStorage.js';

test('adds a number, saves the list, and returns the sum', function () {
const storage = {
getItem: jest.fn().mockReturnValue(JSON.stringify([2, 3])),
setItem: jest.fn(),
};

const result = getNumbersAndSum(storage, 4);

expect(result).toEqual({
numbers: [2, 3, 4],
sum: 9,
});

expect(storage.setItem).toHaveBeenCalledWith(
'enteredNumbers',
JSON.stringify([2, 3, 4])
);
});

test('returns an empty list and zero when nothing is saved', function () {
const storage = {
getItem: jest.fn().mockReturnValue(null),
setItem: jest.fn(),
};

const result = getNumbersAndSum(storage);

expect(result).toEqual({
numbers: [],
sum: 0,
});

expect(storage.setItem).not.toHaveBeenCalled();
});