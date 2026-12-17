const { AppError } = require('../utils/AppError');

function validate(schema, source = 'body') {
  return function validateRequest(req, _res, next) {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      return next(new AppError(400, 'VALIDATION_ERROR', 'Please check the request details.', result.error.flatten()));
    }
    req[source] = result.data;
    return next();
  };
}

module.exports = { validate };
