// Uncomment the code below and write your tests
import {
  getBankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from '.';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    // Write your test here
    const account = getBankAccount(100);

    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    // Write your test here
    const account = getBankAccount(100);
    expect(() => account.withdraw(200)).toThrow(InsufficientFundsError);
  });

  test('should throw error when transferring more than balance', () => {
    // Write your test here
    const accountOne = getBankAccount(100);
    const accountTwo = getBankAccount(100);
    expect(() => accountOne.transfer(200, accountTwo)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    // Write your test here
    const accountOne = getBankAccount(100);
    expect(() => accountOne.transfer(200, accountOne)).toThrow(
      TransferFailedError,
    );
  });

  test('should deposit money', () => {
    // Write your test here
    const account = getBankAccount(100);
    account.deposit(50);
    expect(account.getBalance()).toBe(150);
  });

  test('should withdraw money', () => {
    // Write your test here
    const account = getBankAccount(100);
    account.withdraw(50);
    expect(account.getBalance()).toBe(50);
  });

  test('should transfer money', () => {
    // Write your test here
    const accountOne = getBankAccount(100);
    const accountTwo = getBankAccount(100);
    accountOne.transfer(25, accountTwo);
    expect(accountOne.getBalance()).toBe(75);
    expect(accountTwo.getBalance()).toBe(125);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    // Write your tests here
    const account = getBankAccount(100);
    const fetchResult = await account.fetchBalance();

    if (fetchResult !== null) expect(typeof fetchResult).toBe('number');

    // alternative with mock

    const accountTwo = getBankAccount(1000);
    const fetchSpy = jest.spyOn(accountTwo, 'fetchBalance');

    try {
      await accountTwo.synchronizeBalance();
      const fetchResultTwo = await fetchSpy.mock.results[0]!.value;
      expect(fetchResultTwo).toBe(accountTwo.getBalance());
    } catch {}
  });

  test('should set new balance if fetchBalance returned number', async () => {
    // Write your tests here
    const account = getBankAccount(1000);
    try {
      await account.synchronizeBalance();
      expect(account.getBalance()).toBeLessThanOrEqual(100);
    } catch (error) {
      expect(error).toBeInstanceOf(SynchronizationFailedError);
    }

    // alternative with mock

    const accountTwo = getBankAccount(1000);

    jest.spyOn(accountTwo, 'fetchBalance').mockResolvedValue(50);

    await accountTwo.synchronizeBalance();

    expect(accountTwo.getBalance()).toBe(50);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    // Write your tests here
    const account = getBankAccount(1000);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);

    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
  });
});
