# Backend Setup Guide (Google Sheets)

To store the registration data (Names, Emails, Receipts, etc.), you need to set up a Google Sheet and a script.

## Step 1: Create the Google Sheet
1.  Go to [Google Sheets](https://sheets.google.com) and create a **Blank spreadsheet**.
2.  Name it **GIKI Reunion Responses** (or anything you like).
3.  Rename the bottom tab (Sheet1) to **"Responses"** (Case sensitive! It must match the script).

## Step 2: Add the Script
1.  In your spreadsheet, go to **Extensions > Apps Script**.
2.  A new tab will open with a code editor.
3.  Delete any code usage currently there (like `function myFunction() {...}`).
4.  **Copy all the code** from the local file `backend_script.gs` I created for you.
5.  **Paste it** into the Apps Script editor.
6.  Click the floppy disk icon (💾) or Ctrl+S to **Save**. Name the project "Reunion Backend".

## Step 3: Deploy as Web App
1.  Click the blue **Deploy** button (top right) > **New deployment**.
2.  Click the gear icon (Select type) next to "Select type" and choose **Web app**.
3.  Fill in the details:
    *   **Description**: "Backend for Form"
    *   **Execute as**: **Me** (your email).
    *   **Who has access**: **Anyone** (This is crucial so the public form can send data to it).
4.  Click **Deploy**.
5.  **Authorize Access**: It will ask for permission. Click "Review permissions", choose your account.
    *   *Note: You might see a "Google hasn't verified this app" warning. This is normal because you just wrote it. Click "Advanced" > "Go to Reunion Backend (unsafe)" to proceed.*
6.  Copy the **Web App URL**. It will look like `https://script.google.com/macros/s/.../exec`.

## Step 4: Connect Frontend
1.  Open the `script.js` file on your computer.
2.  Find the line at the top:
    ```javascript
    var SCRIPT_URL = '...'; 
    ```
3.  Replace the URL inside the quotes with your **new Web App URL** from Step 3.
4.  Save `script.js`.

**Done!** Your backend is now live and connected.
