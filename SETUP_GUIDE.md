# Setup Guide - Weather Dashboard

## Step 1: Install Node.js

Node.js is required to run this Next.js project. Follow these steps:

1. **Download Node.js:**
   - Go to https://nodejs.org/
   - Download the **LTS (Long Term Support)** version (recommended)
   - Choose the Windows Installer (.msi) for your system (64-bit or 32-bit)

2. **Install Node.js:**
   - Run the downloaded installer
   - Click "Next" through the installation wizard
   - **Important:** Make sure "Add to PATH" is checked (it should be by default)
   - Click "Install" and wait for installation to complete

3. **Verify Installation:**
   - Close and reopen your terminal/command prompt
   - Run these commands to verify:
     ```
     node --version
     npm --version
     ```
   - You should see version numbers (e.g., v20.x.x and 10.x.x)

## Step 2: Install Project Dependencies

Once Node.js is installed, open a terminal in this project folder and run:

```bash
npm install
```

This will install all the required packages (Next.js, React, Tailwind CSS, etc.)

## Step 3: Get Weather API Key (Optional but Recommended)

To see real weather data, you need a free API key:

1. **Sign up for OpenWeatherMap:**
   - Go to https://openweathermap.org/api
   - Click "Sign Up" (top right)
   - Create a free account
   - Verify your email

2. **Get your API key:**
   - After logging in, go to "API keys" in your account dashboard
   - Copy your default API key (or create a new one)

3. **Add API key to project:**
   - Create a file named `.env.local` in this project folder
   - Add this line (replace with your actual key):
     ```
     NEXT_PUBLIC_WEATHER_API_KEY=your_actual_api_key_here
     ```
   - Save the file

## Step 4: Start the Development Server

Run this command in your terminal:

```bash
npm run dev
```

You should see output like:
```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
```

## Step 5: View Your Website

1. Open your web browser
2. Go to: **http://localhost:3000**
3. You should see your Weather Dashboard!

## Troubleshooting

### PowerShell Execution Policy Error
If you see: `npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled`

**Solution 1: Use Command Prompt (Easiest)**
- Press `Win + R`, type `cmd`, press Enter
- Navigate to your project: `cd "C:\Users\Fillojeta Morina\OneDrive\Desktop\Project"`
- Run `npm install`

**Solution 2: Change PowerShell Execution Policy**
- Open PowerShell as Administrator (Right-click PowerShell → "Run as Administrator")
- Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
- Type `Y` when prompted
- Close and reopen PowerShell
- Navigate to your project and run `npm install`

**Solution 3: Bypass for Current Session**
- In PowerShell, run: `Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process`
- Then run `npm install`

### "npm is not recognized"
- Make sure Node.js is installed
- Close and reopen your terminal after installing Node.js
- Restart your computer if needed

### "Port 3000 is already in use"
- Another application is using port 3000
- Close that application, or Next.js will automatically use port 3001

### Weather data not loading
- Make sure you created `.env.local` with your API key
- Wait a few minutes after creating your API key (it may take time to activate)
- Check that your API key is correct

### Need help?
- Check the main README.md file
- Visit Next.js docs: https://nextjs.org/docs
