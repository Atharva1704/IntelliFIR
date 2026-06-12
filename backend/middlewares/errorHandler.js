import logger from "../utils/logger.js";

export const errorHandler = (err, req, res, next) => {
  logger.error({
    message: err.message,
    stack: err.stack,
    route: req.originalUrl,
  });

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
