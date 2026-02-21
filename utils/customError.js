class customError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = "Custom Error";
    this.statusCode = status;
  }
}
module.exports = customError;
