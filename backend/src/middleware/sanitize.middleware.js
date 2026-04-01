export const sanitizeInput = (req, res, next) => {
  const clean = (obj) => {
    if (!obj || typeof obj !== 'object') return obj

    for (const key in obj) {
      if (typeof obj[key] === 'string') {
        obj[key] = obj[key]
          .replace(/[<>]/g, '') // XSS
          .trim()
      } else if (typeof obj[key] === 'object') {
        clean(obj[key])
      }
    }
  }

  clean(req.body)
  clean(req.params)
  clean(req.query)

  next()
}