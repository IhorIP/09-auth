import { isAxiosError } from 'axios';

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const message = error.response?.data?.response?.message;

    if (typeof message === 'string') {
      return message;
    }

    return error.message;
  }

  return 'Something went wrong. Please try again.';
}
