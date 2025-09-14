const express = require('express');
const path = require('path');
require('dotenv').config();

console.log('=== DEBUG INFORMATION ===');
console.log('Node.js version:', process.version);
console.log('Current directory:', process.cwd());
console.log('Environment variables:');
console.log('- PORT:', process.env.PORT);
console.log('- MONGODB_URI:', process.env.MONGODB_URI);
console.log('- ENCRYPTION_KEY length:', process.env.ENCRYPTION_KEY ? process.env.ENCRYPTION_KEY.length : 'Not set');

// Test encryption
const { encrypt, decrypt, generateToken } = require('./middleware/encryption');
console.log('\n=== ENCRYPTION TEST ===');
const testText = 'Hello World';
const token = generateToken();
console.log('Generated token:', token);
const encrypted = encrypt(testText);
console.log('Encrypted:', encrypted);
const decrypted = decrypt(encrypted.encryptedData, encrypted.iv);
console.log('Decrypted:', decrypted);
console.log('Encryption working:', testText === decrypted ? '✅' : '❌');

// Test database connection
console.log('\n=== DATABASE TEST ===');
const connectDB = require('./config/database');
connectDB().then(connected => {
  console.log('Database connected:', connected ? '✅' : '❌ (using memory storage)');
  
  if (!connected) {
    console.log('\n=== MEMORY STORAGE TEST ===');
    const memoryStorage = require('./storage');
    
    // Test memory storage
    const testNote = {
      token: 'test-token-123',
      encryptedContent: 'test-content',
      iv: 'test-iv'
    };
    
    memoryStorage.save(testNote).then(() => {
      console.log('Memory storage save: ✅');
      return memoryStorage.findByToken('test-token-123');
    }).then(found => {
      console.log('Memory storage find:', found ? '✅' : '❌');
      console.log('Found note:', found);
    }).catch(err => {
      console.error('Memory storage error:', err);
    });
  }
  
  console.log('\n=== STARTING SERVER ===');
  const app = require('./app');
}).catch(err => {
  console.error('Debug script error:', err);
});