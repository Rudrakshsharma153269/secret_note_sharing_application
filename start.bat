@echo off
echo Starting Secret Note Sharing Application...
echo.

cd /d "%~dp0server"

echo Checking if MongoDB is running...
echo If MongoDB is not installed or running, the app will use memory storage.
echo.

echo Starting the application...
node app.js

pause