# Deployment Guide (Publish Online)

To verify the "Reunion Form" online like the example you provided (`gikiclgreunion.vercel.app`), we will use **Vercel**. It is free, fast, and works perfectly for this type of site.

## Prerequisites
-   You need a [GitHub account](https://github.com/).
-   You need a [Vercel account](https://vercel.com/) (Sign up with GitHub).

## Step 1: Push Code to GitHub
First, we need to put your code on GitHub.

1.  Log in to GitHub and create a **New Repository**.
    *   Name: `giki-reunion-form`
    *   Public or Private: Doesn't matter.
    *   Initialize with README: No.
2.  Open a terminal in your project folder (`C:\Users\awanh\OneDrive\Desktop\giki form`) and run these commands:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/giki-reunion-form.git
    git push -u origin main
    ```
    *(Replace `YOUR_USERNAME` with your actual GitHub username and the URL from your new repository)*

## Step 2: Deploy to Vercel
1.  Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** > **"Project"**.
3.  You will see your list of GitHub repositories. Find `giki-reunion-form` and click **"Import"**.
4.  (Optional) If you don't see it, click "Adjust GitHub App Permissions" to give Vercel access to the new repo.
5.  On the "Configure Project" screen:
    *   **Project Name**: Enter `giki-reunion-2025` (or exactly what you want your URL to be, e.g., `gikivercel`).
    *   Vercel will try to give you `giki-reunion-2025.vercel.app`.
6.  Click **"Deploy"**.

## Step 3: Success!
-   Vercel will build your site in about 1 minute.
-   Once done, you will get a domain like `giki-reunion-form.vercel.app`.
-   **Your form is now live online!**

## Final Check
Make sure you completed the **Backend Setup** first! If you didn't update `script.js` with your specific Google Script URL before pushing to GitHub, the form won't save data.
-   If you need to update it later:
    1.  Edit `script.js` locally.
    2.  `git add script.js`
    3.  `git commit -m "Update backend URL"`
    4.  `git push`
    -   Vercel will automatically detect the change and update the live site.
