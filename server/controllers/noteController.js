const Note = require('../models/Note');
const { encrypt, decrypt, generateToken } = require('../middleware/encryption');
const memoryStorage = require('../storage');

/**
 * Render create note page
 */
const renderCreatePage = (req, res) => {
  res.render('create', { message: null });
};

/**
 * Create new encrypted note
 */
const createNote = async (req, res) => {
  try {
    console.log('=== CREATE NOTE REQUEST ===');
    console.log('Request body:', req.body);
    console.log('Headers:', req.headers);
    
    const { content } = req.body;
    
    if (!content || content.trim() === '') {
      console.log('❌ No content provided');
      return res.render('create', { message: 'Please enter note content' });
    }

    console.log('✅ Content length:', content.length);
    
    // Generate unique token and encrypt content
    const token = generateToken();
    console.log('✅ Generated token:', token);
    
    const { encryptedData, iv } = encrypt(content);
    console.log('✅ Content encrypted successfully');
    console.log('Encrypted data length:', encryptedData.length);
    console.log('IV:', iv);

    // Save to database or memory storage
    const noteData = {
      token,
      encryptedContent: encryptedData,
      iv
    };

    if (global.useMemoryStorage) {
      console.log('📝 Using memory storage');
      const savedNote = await memoryStorage.save(noteData);
      console.log('✅ Note saved to memory:', savedNote);
    } else {
      console.log('🗄️ Using database storage');
      const note = new Note(noteData);
      const savedNote = await note.save();
      console.log('✅ Note saved to database:', savedNote._id);
    }

    console.log('🎉 Note saved successfully, rendering success page');
    console.log('Token to display:', token);
    res.render('success', { token });
  } catch (error) {
    console.error('❌ Create note error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).render('create', { message: 'Error creating note. Please try again.' });
  }
};

/**
 * Render view note page
 */
const renderViewPage = (req, res) => {
  res.render('view', { message: null, note: null });
};

/**
 * Get and decrypt note by token
 */
const getNote = async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token || token.trim() === '') {
      return res.render('view', { message: 'Please enter a valid token', note: null });
    }

    // Find note by token
    let note;
    if (global.useMemoryStorage) {
      note = await memoryStorage.findByToken(token.trim());
    } else {
      note = await Note.findOne({ token: token.trim() });
    }
    
    if (!note) {
      return res.render('view', { message: 'Invalid token or note not found', note: null });
    }

    // Decrypt content
    const decryptedContent = decrypt(note.encryptedContent, note.iv);
    
    res.render('view', { 
      message: null, 
      note: { content: decryptedContent, createdAt: note.createdAt }
    });
  } catch (error) {
    console.error('Get note error:', error);
    res.render('view', { message: 'Error retrieving note. Please try again.', note: null });
  }
};

module.exports = {
  renderCreatePage,
  createNote,
  renderViewPage,
  getNote
};