const errorMiddleware = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: "Ya existe un registro con ese valor unico.",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: Object.values(err.errors)
        .map((value) => value.message)
        .join(" "),
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      message: "El identificador proporcionado no es valido.",
    });
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    message: err.message || "Error interno del servidor.",
  });
};

module.exports = errorMiddleware;
