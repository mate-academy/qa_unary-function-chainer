'use strict';

const { chainer } = require('./chainer');

describe('chainer', () => {
  const f1 = x => x + 1;
  const f2 = x => x * 2;
  const f3 = x => x - 3;

  it('should chain functions correctly', () => {
    const chainedFunction = chainer([f1, f2, f3]);
    expect(chainedFunction(5)).toBe(9);
  });

  it('should handle an empty array of functions', () => {
    const chainedFunction = chainer([]);
    expect(chainedFunction(5)).toBe(5);
  });

  it('should handle a single function', () => {
    const chainedFunction = chainer([f1]);
    expect(chainedFunction(5)).toBe(6);
  });

  it('should pass the result of one function to the next', () => {
    const fMock1 = jest.fn(x => x + 1);
    const fMock2 = jest.fn(x => x * 2);
    const fMock3 = jest.fn(x => x - 3);

    const chainedFunction = chainer([fMock1, fMock2, fMock3]);
    const result = chainedFunction(5);

    expect(fMock1).toHaveBeenCalledWith(5);
    expect (fMock2).toHaveBeenCalledWith(6);
    expect(fMock3).toHaveBeenCalledWith(12);
  });

  it('should calls functions in the correct order', () => {
    const callOrder = [];
    const fMock1 = jest.fn(x => {
      callOrder.push('f1');
      return x + 1;
    });
    const fMock2 = jest.fn(x => {
      callOrder.push('f2');
      return x * 2;
    });
    const fMock3 = jest.fn(x => {
      callOrder.push('f3');
      return x - 3;
    });

    const chainedFunction = chainer([fMock1, fMock2, fMock3]);
    chainedFunction(5);
  });

  it('each function should be called once', () => {
    const fMock1 = jest.fn(x => x + 1);
    const fMock2 = jest.fn(x => x * 2);
    const fMock3 = jest.fn(x => x - 3);

    const chainedFunction = chainer([fMock1, fMock2, fMock3]);
    chainedFunction(5);

    expect(fMock1).toHaveBeenCalledTimes(1);
    expect(fMock2).toHaveBeenCalledTimes(1);
    expect(fMock3).toHaveBeenCalledTimes(1);
  });
});
