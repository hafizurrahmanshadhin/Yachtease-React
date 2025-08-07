import { AxiosError } from 'axios';

export default function errorResponse(err, callbackError) {
  console.log(err);
  if (err instanceof AxiosError) {
    if (err.response) {
      const status = err.response.status;
      const data = err.response.data;

      console.log({ status, data });

      switch (status) {
        case 401:
          return 'Unauthorized. Please login again';
        case 422:
          if (
            callbackError &&
            data?.errors &&
            typeof data?.errors === 'object'
          ) {
            callbackError?.(data.errors);
            return null;
          }
          return data?.message || 'Something went wrong';
        default:
          return data?.message || 'Something went wrong';
      }
    } else if (err.request) {
      return 'Internet connection error';
    }
  } else if (err instanceof Error) {
    return err.message || 'Something went wrong';
  }

  return 'Something went wrong';
}
