export const successResponse = (res, data, message = 'Operation successful') => {
  return res.status(200).json({
    status: 'success',
    message,
    data
  });
};

export const errorResponse = (res, error, statusCode = 500) => {
  return res.status(statusCode).json({
    status: 'error',
    message: error.message || 'Internal Server Error'
  });
};