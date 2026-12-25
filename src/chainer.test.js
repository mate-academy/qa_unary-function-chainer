'use strict';

const { chainer } = require('./chainer');

describe('chainer', () => {
  it('should be a function', () => {
    expect(chainer).toBeInstanceOf(Function);
  });

  it('should return a function', () => {
    const result = chainer([]);

    expect(result).toBeInstanceOf(Function);
  });

  it('should return the initial value for an empty functions array', () => {
    const result = chainer([])(0);

    expect(result).toBe(0);
  });

  it('should apply a single function to the initial value', () => {
    const fn = jest.fn((x) => x + 5);

    const result = chainer([fn])(0);

    expect(result).toBe(5);
    expect(fn).toHaveBeenCalledWith(0);
  });

  it('should call each function exactly once', () => {
    const fn1 = jest.fn();
    const fn2 = jest.fn();
    const fn3 = jest.fn();

    chainer([fn1, fn2, fn3])(0);

    expect(fn1).toHaveBeenCalledTimes(1);
    expect(fn2).toHaveBeenCalledTimes(1);
    expect(fn3).toHaveBeenCalledTimes(1);
  });

  it('should pass each function result to the next function', () => {
    const fn1 = (x) => x + 5;
    const fn2 = (x) => x * 2;
    const fn3 = (x) => x - 3;

    const result = chainer([fn1, fn2, fn3])(0);

    expect(result).toBe(7);
  });

  it('should execute functions in the provided order', () => {
    const fn1 = jest.fn();
    const fn2 = jest.fn();
    const fn3 = jest.fn();

    chainer([fn1, fn2, fn3])(0);

    expect(fn1.mock.invocationCallOrder[0]).toBeLessThan(
      fn2.mock.invocationCallOrder[0],
    );

    expect(fn2.mock.invocationCallOrder[0]).toBeLessThan(
      fn3.mock.invocationCallOrder[0],
    );
  });
});
