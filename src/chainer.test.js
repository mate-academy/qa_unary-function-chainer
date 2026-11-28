'use strict';

const { chainer } = require('./chainer');

describe('chainer', () => {
  it('should be declared', () => {
    expect(chainer).toBeInstanceOf(Function);
  });

  it('should apply unary functions sequentially from left to right', () => {
    const addTwo = jest.fn((x) => x + 2);
    const multiplyByThree = jest.fn((x) => x * 3);
    const subtractOne = jest.fn((x) => x - 1);

    const pipeline = chainer([addTwo, multiplyByThree, subtractOne]);
    const result = pipeline(5);

    expect(result).toBe(20);
    expect(addTwo).toHaveBeenCalledTimes(1);
    expect(addTwo).toHaveBeenCalledWith(5);

    expect(multiplyByThree).toHaveBeenCalledTimes(1);
    expect(multiplyByThree).toHaveBeenCalledWith(7);

    expect(subtractOne).toHaveBeenCalledTimes(1);
    expect(subtractOne).toHaveBeenCalledWith(21);
  });

  it('should work with a single function in the array', () => {
    const multiplyByThree = jest.fn((x) => x * 3);
    const pipeline = chainer([multiplyByThree]);

    expect(pipeline(4)).toBe(12);
    expect(multiplyByThree).toHaveBeenCalledTimes(1);
    expect(multiplyByThree).toHaveBeenCalledWith(4);
  });

  it('should return input unchanged when given an empty array', () => {
    const pipeline = chainer([]);

    expect(pipeline('hello')).toBe('hello');
    expect(pipeline(42)).toBe(42);
  });

  it(
    'should support transformations that change' +
      'value types along the chain',
    () => {
      const addTwo = jest.fn((x) => x + 2);
      const multiplyByThree = jest.fn((x) => x * 3);
      const toStringWithPrefix = jest.fn((x) => `Result: ${x}`);

      const pipeline = chainer([addTwo, multiplyByThree, toStringWithPrefix]);

      expect(pipeline(5)).toBe('Result: 21');
      expect(toStringWithPrefix).toHaveBeenCalledWith(21);
    },
  );
});
