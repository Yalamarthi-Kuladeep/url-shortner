export const getApiErrorMessage = (error, fallback = 'Something went wrong') => {
  if (error.response?.data?.errors?.length) {
    return error.response.data.errors.map((item) => item.message).join(', ');
  }

  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.request) {
    return 'Cannot reach API server. Start the backend on port 5000.';
  }

  return error.message || fallback;
};
