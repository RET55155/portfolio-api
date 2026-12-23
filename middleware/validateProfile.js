function validateProfile(req, res, next) {
  const body = req.body || {};
  const requiredFields = ['name', 'email', 'title', 'bio'];

  for (const field of requiredFields) {
    const value = body[field];

    if (typeof value !== 'string' || value.trim() === '') {
      return res.status(400).json({ error: `${field} is required` });
    }
  }

  if (!body.email.includes('@')) {
    return res.status(400).json({ error: 'email must contain @' });
  }

  if (body.skills && !Array.isArray(body.skills)) {
    return res.status(400).json({ error: 'skills must be an array' });
  }

  next();
}

module.exports = validateProfile;
