const express = require('express');
const noteController = require('../controllers/noteController');
const router = express.Router();

/**
 * Note Routes - Define all endpoints for note operations
 */

// GET / - Home page (redirect to create)
router.get('/', (req, res) => {
  res.redirect('/create');
});

// GET /create - Show create note form
router.get('/create', noteController.renderCreatePage);

// POST /create - Create new note
router.post('/create', noteController.createNote);

// GET /view - Show token input form
router.get('/view', noteController.renderViewPage);

// POST /view - Retrieve note by token
router.post('/view', noteController.getNote);

module.exports = router;