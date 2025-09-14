const mongoose = require('mongoose');

/**
 * Note Schema - Defines the structure for storing encrypted notes
 */
const noteSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true,
    index: true // Index for faster token lookups
  },
  encryptedContent: {
    type: String,
    required: true
  },
  iv: {
    type: String,
    required: true // Initialization vector for encryption
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 604800 // Auto-delete after 7 days (604800 seconds)
  }
});

module.exports = mongoose.model('Note', noteSchema);