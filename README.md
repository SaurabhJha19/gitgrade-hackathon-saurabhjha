# GitHub Repository Analyzer

**GitHub Repository Analyzer** is an intelligent, AI-powered tool designed to provide deep insights, quality assessments, and actionable improvement roadmaps for any public GitHub repository. It acts as a virtual coding mentor, helping developers understand their project's health and potential at a glance.

**Live Project (Vercel)** - https://gitgrade-hackathon-saurabhjha.vercel.app/

![GitHub Repository Analyzer](https://img.shields.io/badge/Status-Active-success)

## 🚀 Features

-   **🔍 Instant Analysis**: Simply paste a GitHub URL to get immediate stats.
-   **📈 Health Score**: A heuristic-based scoring system (0-100) evaluating essential project practices (README, Tests, CI/CD, License).
-   **🤖 AI-Powered Summary**: Integrated with **Google Gemini Pro** to generate concise, context-aware summaries of the project's purpose and state.
-   **🛣️ Improvement Roadmap**: Personalized, actionable steps to enhance the codebase, tailored to the specific repository constraints.
-   **🧠 Deep Insights**:
    -   **Code Quality**: AI assessment of code structure and testing.
    -   **Applicability**: Real-world usage evaluation (Prototype vs. Production).
    -   **Maintainability**: Analysis of contribution health and commit consistency.
-   **📊 Detailed Stats**: Visual breakdown of file extensions, commit history, open PRs, branches, and contributor count.

## 🛠️ Tech Stack

This project is built with a modern, performance-focused stack:

### Frontend
-   **[Next.js 15](https://nextjs.org/)**: React framework for server-side rendering and static generation.
-   **[React 19](https://react.dev/)**: The latest version of the library for web and native user interfaces.
-   **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework for rapid UI development.
-   **[Framer Motion](https://www.framer.com/motion/)**: For smooth, complex animations and transitions.
-   **[Lucide React](https://lucide.dev/)**: Beuatiful and consistent icon library.

### Backend & AI
-   **Next.js API Routes**: Serverless functions handling data fetching and processing.
-   **[Google Generative AI (Gemini)](https://ai.google.dev/)**: Powering the qualitative analysis and roadmap generation.
-   **[Octokit](https://github.com/octokit/octokit.js)**: Official GitHub SDK for fetching repository metadata, trees, and statistics.

## ⚙️ How It Works

1.  **Input**: The user provides a repository URL (e.g., `https://github.com/facebook/react`).
2.  **Fetch**: The backend uses `Octokit` to gather metadata, file structure, README content, and recent activity (commits/PRs).
3.  **Heuristics**: A local algorithm calculates a base "Health Score" based on best practices presence (e.g., `hasTests`, `hasCiCd`).
4.  **AI Analysis**: The gathered data is fed into a prompt for **Gemini Pro**, which acts as a senior engineer to evaluate quality and generating the summary/roadmap.
5.  **Display**: The frontend renders the results with a sleek, dark-themed UI featuring "Typewriter" effects and glassmorphism cards.

## 📦 Getting Started

Follow these steps to run the project locally.

### Prerequisites
-   Node.js 18+ installed.
-   A GitHub Account (for Personal Access Token).
-   A Google Cloud Account (for Gemini API Key).

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/repository-mirror.git
    cd repository-mirror
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory and add your keys:
    ```env
    # Required for higher rate limits
    GITHUB_TOKEN=your_github_personal_access_token
    
    # Required for AI analysis
    GEMINI_API_KEY=your_google_gemini_api_key
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

5.  **Open in Browser**
    Visit `http://localhost:3000` to see the app.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
