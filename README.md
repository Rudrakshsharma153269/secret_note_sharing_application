# Secret Note Sharing Application

A secure, token-based note sharing application built with Node.js, Express.js, MongoDB, and EJS. Share sensitive information securely with auto-expiring encrypted notes.

## 🔐 Features

- **Secure Encryption**: Notes are encrypted using AES-256-CBC encryption
- **Token-Based Access**: Each note generates a unique access token
- **Auto-Expiration**: Notes automatically delete after 7 days
- **Rate Limiting**: Protection against spam and abuse
- **Responsive Design**: Works on desktop and mobile devices
- **Security Headers**: Helmet.js for enhanced security
- **MongoDB Integration**: Optimized database schema with indexing

## 🏗️ Project Structure

```
secret_note_sharing_application/
├── client/                     # Frontend files
│   ├── public/
│   │   ├── css/
│   │   │   └── style.css      # Responsive CSS styles
│   │   └── js/                # Client-side JavaScript
│   └── views/                 # EJS templates
│       ├── layout.ejs         # Base layout template
│       ├── create.ejs         # Create note page
│       ├── success.ejs        # Success page with token
│       └── view.ejs           # View note page
├── server/                    # Backend files
│   ├── config/
│   │   └── database.js        # MongoDB connection
│   ├── controllers/
│   │   └── noteController.js  # Business logic
│   ├── middleware/
│   │   └── encryption.js      # Encryption utilities
│   ├── models/
│   │   └── Note.js           # MongoDB schema
│   ├── routes/
│   │   └── noteRoutes.js     # API routes
│   ├── .env                  # Environment variables
│   ├── app.js               # Express server setup
│   └── package.json         # Server dependencies
├── package.json             # Root package.json
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd secret_note_sharing_application
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Configure environment variables**
   
   Edit `server/.env` file:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/secret_notes
   ENCRYPTION_KEY=YourSecure32CharacterEncryptionKey!
   ```

   **Important**: Change the `ENCRYPTION_KEY` to a secure 32-character string in production.

4. **Start MongoDB**
   
   For local MongoDB:
   ```bash
   mongod
   ```
   
   Or use MongoDB Atlas cloud service.

5. **Run the application**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

6. **Access the application**
   
   Open your browser and navigate to: `http://localhost:3000`

## 📖 Usage

### Creating a Secret Note

1. Navigate to the "Create Note" page
2. Enter your secret message in the text area
3. Click "Create Secure Note"
4. **Save the generated token** - it cannot be recovered!
5. Share the token with intended recipients

### Viewing a Secret Note

1. Navigate to the "View Note" page
2. Enter the access token
3. Click "View Note" to decrypt and display the message

## 🔒 Security Features

### Encryption
- **Algorithm**: AES-256-CBC
- **Key Management**: Environment-based encryption keys
- **Initialization Vectors**: Unique IV for each note

### Token Security
- **Generation**: Cryptographically secure random tokens (64 characters)
- **Uniqueness**: Database-enforced unique constraints
- **Access Control**: Token required for decryption

### Additional Security
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Security Headers**: Helmet.js protection
- **Auto-Expiration**: Notes delete after 7 days
- **Input Validation**: Server-side validation and sanitization

## 🗄️ Database Schema

### Note Collection
```javascript
{
  token: String,           // Unique access token (indexed)
  encryptedContent: String, // AES-256 encrypted note content
  iv: String,              // Initialization vector for encryption
  createdAt: Date          // Auto-expires after 7 days
}
```

### Indexes
- `token`: Unique index for fast token lookups
- `createdAt`: TTL index for automatic document expiration

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/`      | Redirect to create page |
| GET    | `/create` | Show create note form |
| POST   | `/create` | Create new encrypted note |
| GET    | `/view`   | Show token input form |
| POST   | `/view`   | Retrieve and decrypt note |

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/secret_notes |
| `ENCRYPTION_KEY` | 32-character encryption key | (default key - change in production) |

### Rate Limiting
- **Window**: 15 minutes
- **Max Requests**: 100 per IP
- **Customizable**: Modify in `server/app.js`

## 🚀 Deployment

### Production Checklist

1. **Environment Variables**
   - Set secure `ENCRYPTION_KEY` (32 characters)
   - Configure production `MONGODB_URI`
   - Set appropriate `PORT`

2. **Database**
   - Use MongoDB Atlas or secure MongoDB instance
   - Enable authentication
   - Configure network access

3. **Security**
   - Enable HTTPS
   - Configure firewall rules
   - Monitor rate limiting logs

### Docker Deployment (Optional)

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

### Manual Testing
1. Create a note and verify token generation
2. Use token to retrieve and decrypt note
3. Test with invalid tokens
4. Verify auto-expiration (after 7 days)

### Security Testing
- Test rate limiting with multiple requests
- Verify encryption/decryption integrity
- Test with malformed inputs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔍 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network connectivity

**Encryption Errors**
- Ensure `ENCRYPTION_KEY` is exactly 32 characters
- Check for special characters in environment variables

**Port Already in Use**
- Change `PORT` in `.env` file
- Kill existing processes on the port

### Support

For issues and questions:
1. Check the troubleshooting section
2. Review server logs for error details
3. Ensure all dependencies are installed correctly

## 🎯 Future Enhancements

- [ ] User authentication system
- [ ] Custom expiration times
- [ ] File attachment support
- [ ] Email notifications
- [ ] API rate limiting per user
- [ ] Note access logging
- [ ] Bulk note operations

---

**⚠️ Security Notice**: This application handles sensitive data. Always use HTTPS in production and regularly update dependencies for security patches.