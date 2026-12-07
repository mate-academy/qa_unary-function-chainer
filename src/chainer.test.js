'use strict';

const { chainer } = require('./chainer');

describe('chainer', () => {
  it('should be declared', () => {
    expect(chainer).toBeInstanceOf(Function);
  });

  it('should return a function', () => {
    const result = chainer([]);

    expect(result).toBeInstanceOf(Function);
  });

  it('should return the input if functions array is empty', () => {
    const result = chainer([])(5);

    expect(result).toBe(5);
  });

  it('should apply one function to the input', () => {
    const first = jest.fn((x) => x * 2);

    const result = chainer([first])(5);

    expect(result).toBe(10);
    expect(first).toHaveBeenCalledWith(5);
  });

  it('should apply functions in the correct order', () => {
    const first = jest.fn((x) => x * 2);
    const second = jest.fn((x) => x + 2);
    const third = jest.fn((x) => x ** 2);

    const result = chainer([first, second, third])(0);

    expect(result).toBe(4);
    expect(first).toHaveBeenCalledWith(0);
    expect(second).toHaveBeenCalledWith(0);
    expect(third).toHaveBeenCalledWith(2);
  });

  it('should call each function only once', () => {
    const first = jest.fn((x) => x + 1);
    const second = jest.fn((x) => x + 2);
    const third = jest.fn((x) => x + 3);

    chainer([first, second, third])(5);

    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
    expect(third).toHaveBeenCalledTimes(1);
  });

  it('should pass the result of each function to the next one', () => {
    const first = jest.fn((x) => x + 10);
    const second = jest.fn((x) => x * 2);
    const third = jest.fn((x) => x - 5);

    const result = chainer([first, second, third])(5);

    expect(first).toHaveBeenCalledWith(5);
    expect(second).toHaveBeenCalledWith(15);
    expect(third).toHaveBeenCalledWith(30);
    expect(result).toBe(25);
  });
});
