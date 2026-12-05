import { updateNumbers } from './persisted-numbers';

const storageKey = 'persisted-addition:numbers';
let storage;

beforeEach(() => {
    const values = new Map();
    storage = {
        getItem: jest.fn(key => values.get(key) ?? null),
        setItem: jest.fn((key, value) => values.set(key, value)),
    };
});

test('returns an empty list and a zero sum on the first visit', () => {
    expect(updateNumbers(storage)).toEqual({ numbers: [], sum: 0 });
    expect(storage.setItem).not.toHaveBeenCalled();
});

test('stores entered integers in order and returns their running sum', () => {
    expect(updateNumbers(storage, 4)).toEqual({ numbers: [4], sum: 4 });
    expect(updateNumbers(storage, -2)).toEqual({ numbers: [4, -2], sum: 2 });
    expect(updateNumbers(storage, 0)).toEqual({ numbers: [4, -2, 0], sum: 2 });
    expect(storage.getItem(storageKey)).toBe('[4,-2,0]');
});

test('restores saved numbers and recalculates the total without writing', () => {
    storage.setItem(storageKey, '[4,-2,0]');
    storage.setItem.mockClear();

    expect(updateNumbers(storage)).toEqual({ numbers: [4, -2, 0], sum: 2 });
    expect(storage.setItem).not.toHaveBeenCalled();
});

test.each(['invalid JSON', 'null', '[1,"2"]'])('recovers from stored value %s', value => {
    storage.setItem(storageKey, value);

    expect(updateNumbers(storage)).toEqual({ numbers: [], sum: 0 });
    expect(updateNumbers(storage, 3)).toEqual({ numbers: [3], sum: 3 });
    expect(storage.getItem(storageKey)).toBe('[3]');
});
