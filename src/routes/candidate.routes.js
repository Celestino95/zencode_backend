const express = require('express');
const router = express.Router();

const {
    getAllCandidates,
    createCandidate
} = require('../controllers/candidate.controller');

router.get('/', getAllCandidates);
router.post('/', createCandidate);

module.exports = router;