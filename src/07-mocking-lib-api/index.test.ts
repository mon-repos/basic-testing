// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: (fn: (...args: unknown[]) => unknown) => fn,
}));

describe('throttledGetDataFromApi', () => {
  test('should create instance with provided base url', async () => {
    // Write your test here
    const get = jest.fn().mockResolvedValue({ data: { id: 1 } });
    (axios.create as jest.Mock).mockReturnValue({ get });

    await throttledGetDataFromApi('/posts/1');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    // Write your test here
    const get = jest.fn().mockResolvedValue({ data: { id: 1 } });
    (axios.create as jest.Mock).mockReturnValue({ get });

    await throttledGetDataFromApi('/posts/1');

    expect(get).toHaveBeenCalledWith('/posts/1');
  });

  test('should return response data', async () => {
    // Write your test here
    const get = jest.fn().mockResolvedValue({ data: { id: 1 } });
    (axios.create as jest.Mock).mockReturnValue({ get });

    await expect(throttledGetDataFromApi('/posts/1')).resolves.toEqual({
      id: 1,
    });
  });
});
