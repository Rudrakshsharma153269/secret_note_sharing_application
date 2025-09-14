@echo off
echo Installing Secret Note Sharing Application...
echo.

echo Step 1: Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install server dependencies
    pause
    exit /b 1
)

echo.
echo Step 2: Checking MongoDB connection...
echo Please ensure MongoDB is running on your system.
echo Default connection: mongodb://localhost:27017/secret_notes
echo.

echo Step 3: Environment setup...
echo Please check server/.env file for configuration.
echo Make sure to set a secure ENCRYPTION_KEY in production!
echo.

echo Installation completed successfully!
echo.
echo To start the application:
echo   npm start
echo.
echo To start in development mode:
echo   npm run dev
echo.
pause