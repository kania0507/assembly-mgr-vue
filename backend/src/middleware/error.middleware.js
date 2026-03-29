export const errorHandler = (err, req, res, next) => {
  console.log(err);

  console.error(error);

  res.status(500).json({ 
    error: error.message || "Internal server error" 
  });
};