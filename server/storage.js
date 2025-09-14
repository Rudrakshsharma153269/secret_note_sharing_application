// In-memory storage for demo when MongoDB is not available
const notes = new Map();

const memoryStorage = {
  async save(noteData) {
    try {
      const noteWithTimestamp = {
        ...noteData,
        createdAt: new Date()
      };
      notes.set(noteData.token, noteWithTimestamp);
      console.log('💾 Memory storage: Note saved with token:', noteData.token);
      console.log('💾 Total notes in memory:', notes.size);
      return noteWithTimestamp;
    } catch (error) {
      console.error('❌ Memory storage save error:', error);
      throw error;
    }
  },

  async findByToken(token) {
    try {
      const note = notes.get(token) || null;
      console.log('🔍 Memory storage: Looking for token:', token);
      console.log('🔍 Found note:', note ? 'Yes' : 'No');
      return note;
    } catch (error) {
      console.error('❌ Memory storage find error:', error);
      return null;
    }
  },

  // Helper method to see all stored tokens (for debugging)
  getAllTokens() {
    return Array.from(notes.keys());
  }
};

module.exports = memoryStorage;