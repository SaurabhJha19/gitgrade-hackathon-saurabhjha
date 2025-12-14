# Deploying to Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

## Prerequisites
1.  **Push to GitHub**: Your code must be pushed to a GitHub repository.
    *   If you haven't done this yet, create a new repository on GitHub.
    *   Run these commands in your project folder:
        ```bash
        git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
        git branch -M main
        git push -u origin main
        ```

## Step 1: Create Project on Vercel
1.  Go to the [Vercel Dashboard](https://vercel.com/dashboard) and log in.
2.  Click **"Add New..."** -> **"Project"**.
3.  Select **"Continue with GitHub"**.
4.  Find your repository `github-repository-analyzer` (or whatever you named it) and click **"Import"**.

## Step 2: Configure Project
Vercel will auto-detect that this is a Next.js project. You generally don't need to change the build settings.

### ⚠️ Important: Environment Variables
You **MUST** add your environment variables for the app to work. Expand the **"Environment Variables"** section and add:

| Name | Value |
|------|-------|
| `GITHUB_TOKEN` | Your GitHub Personal Access Token (starts with `ghp_` or similar) |
| `GEMINI_API_KEY` | Your Google Gemini API Key |

*Note: You can find these values in your local `.env` file.*

## Step 3: Deploy
1.  Click **"Deploy"**.
2.  Wait for a minute while Vercel builds and deploys your site.
3.  Once finished, you will see a screenshot of your app. Click on the dashboard to get your live URL (e.g., `https://your-project.vercel.app`).

## Troubleshooting
-   **Build Failures**: Check the "Logs" tab in Vercel. Common issues include TypeScript errors (run `npm run lint` locally to check).
-   **API Errors**: If the AI or GitHub data fetching fails, verify your Environment Variables in the Vercel Project Settings > Environment Variables.
