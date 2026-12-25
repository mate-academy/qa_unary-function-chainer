'use strict';

const { chainer } = require('./chainer');

describe('chainer', () => {
  it('should return a function', () => {
    const result = chainer([]);

    expect(result).toBeInstanceOf(Function);
  });

  it('should return the same input if functions array is empty', () => {
    const result = chainer([])(5);

    expect(result).toBe(5);
  });

  it('should apply a single function to input', () => {
    const double = jest.fn((x) => x * 2);

    const result = chainer([double])(5);

    expect(result).toBe(10);
    expect(double).toHaveBeenCalledTimes(1);
    expect(double).toHaveBeenCalledWith(5);
  });

  it('should apply multiple functions in the correct order', () => {
    const f1 = jest.fn((x) => x * 2);
    const f2 = jest.fn((x) => x + 2);
    const f3 = jest.fn((x) => Math.pow(x, 2));

    const result = chainer([f1, f2, f3])(0);

    expect(result).toBe(4);
    expect(f1).toHaveBeenCalledWith(0);
    expect(f2).toHaveBeenCalledWith(0);
    expect(f3).toHaveBeenCalledWith(2);
  });

  it('should pass the result of each function to the next one', () => {
    const calls = [];

    const f1 = jest.fn((x) => {
      calls.push(x);

      return x + 1;
    });

    const f2 = jest.fn((x) => {
      calls.push(x);

      return x * 2;
    });

    const f3 = jest.fn((x) => {
      calls.push(x);

      return x - 3;
    });

    const result = chainer([f1, f2, f3])(5);

    expect(result).toBe(9);
    expect(calls).toEqual([5, 6, 12]);
  });

  it('should call each function only once', () => {
    const f1 = jest.fn((x) => x + 1);
    const f2 = jest.fn((x) => x + 2);
    const f3 = jest.fn((x) => x + 3);

    chainer([f1, f2, f3])(10);

    expect(f1).toHaveBeenCalledTimes(1);
    expect(f2).toHaveBeenCalledTimes(1);
    expect(f3).toHaveBeenCalledTimes(1);
  });

  it('should work with negative numbers', () => {
    const result = chainer([(x) => x * 2, (x) => x - 5, (x) => Math.abs(x)])(
      -3,
    );

    expect(result).toBe(11);
  });

  it('should work with decimal numbers', () => {
    const result = chainer([(x) => x / 2, (x) => x + 1.5, (x) => x * 2])(5);

    expect(result).toBe(8);
  });
});
