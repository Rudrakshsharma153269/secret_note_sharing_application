const crypto = require('crypto');

const ALGORITHM = 'aes-256-cbc';
// Ensure encryption key is exactly 32 bytes for AES-256
const ENCRYPTION_KEY = Buffer.from(process.env.ENCRYPTION_KEY || 'default-32-char-key-for-encryption!!', 'utf8').slice(0, 32);

/**
 * Encrypt text using AES-256-CBC
 */
const encrypt = (text) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return {
    encryptedData: encrypted,
    iv: iv.toString('hex')
  };
};

/**
 * Decrypt text using AES-256-CBC
 */
const decrypt = (encryptedData, iv) => {
  const ivBuffer = Buffer.from(iv, 'hex');
  const decipher = crypto.createDecipheriv(ALGORITHM, ENCRYPTION_KEY, ivBuffer);
  let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
};

/**
 * Generate random token for note access
 */
const generateToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

module.exports = { encrypt, decrypt, generateToken };