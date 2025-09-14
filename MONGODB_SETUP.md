# MongoDB Setup Guide for Secret Note Application

## Option 1: Install MongoDB Locally (Recommended)

### Download and Install MongoDB Community Server:
1. Go to https://www.mongodb.com/try/download/community
2. Download MongoDB Community Server for Windows
3. Run the installer and follow the setup wizard
4. Choose "Complete" installation
5. Install MongoDB as a Windows Service (recommended)

### Start MongoDB:
1. Open Command Prompt as Administrator
2. Run: `net start MongoDB`
3. MongoDB will be available at `mongodb://localhost:27017`

## Option 2: Use MongoDB Atlas (Cloud)

### Setup MongoDB Atlas:
1. Go to https://www.mongodb.com/atlas
2. Create a free account
3. Create a new cluster (free tier available)
4. Get your connection string
5. Update the `.env` file with your Atlas connection string

Example Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/secret_notes?retryWrites=true&w=majority
```

## Option 3: Use Memory Storage (Current Fallback)

If MongoDB is not available, the application automatically uses in-memory storage.
This means:
- Notes are stored in RAM only
- Notes are lost when the server restarts
- Good for testing, not for production

## Current Configuration

Your current `.env` file is set to:
```
MONGODB_URI=mongodb://localhost:27017/secret_notes
```

This expects MongoDB to be running locally on port 27017.

## Troubleshooting

### If you see "MongoDB not available, using in-memory storage":
1. Check if MongoDB service is running: `net start MongoDB`
2. Check if MongoDB is listening on port 27017
3. Try connecting with MongoDB Compass to `mongodb://localhost:27017`

### If notes are not persisting:
- The app is using memory storage
- Install and start MongoDB, then restart the application

## Testing the Application

1. Run the debug script: `node debug.js` (from the server folder)
2. This will test all components and show you what's working
3. Start the main application: `node app.js`
4. Open browser to `http://localhost:3000`