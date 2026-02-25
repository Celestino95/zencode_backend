const candidateService = require('../services/candidate.service');

exports.getAllCandidates = (req, res) => {
  const candidates = candidateService.getAll();
  res.status(200).json(candidates);
};

exports.createCandidate = (req, res, next) => {
  try {
    const { name, email, phone, position } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: 'Name and email are required'
      });
    }

    const newCandidate = candidateService.create({
      name,
      email,
      phone,
      position
    });

    res.status(201).json(newCandidate);
  } catch (error) {
    next(error);
  }
};