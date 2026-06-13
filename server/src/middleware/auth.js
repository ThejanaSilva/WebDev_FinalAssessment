const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

  try {
    const verified = jwt.verify(token, process.env.SECRET_KEY || 'SLBFE_SUPER_SECRET_KEY');
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token.' });
  }
};

const officerAuth = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== 'OFFICER') {
      return res.status(403).json({ error: 'Access denied. Officers only.' });
    }
    next();
  });
};

const companyAuth = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== 'COMPANY' && req.user.role !== 'OFFICER') {
      return res.status(403).json({ error: 'Access denied. Company or Officer only.' });
    }
    next();
  });
};

module.exports = { auth, officerAuth, companyAuth };