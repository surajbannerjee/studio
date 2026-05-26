# DisciplineX - Elite Transformation Platform

This project is a premium fitness discipline and life transformation app built with Next.js, React, Tailwind CSS, ShadCN UI, and Genkit for AI features.

## Getting Started Locally

To take this project from the workspace to your local machine:

1.  **Copy the Code**: Manually copy the files from this workspace into a folder on your computer.
2.  **Environment Variables**: Create a `.env.local` file in the root directory and add your Firebase and Google AI credentials:
    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id
    NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
    
    # Required for Genkit AI Features
    GOOGLE_GENAI_API_KEY=your_google_ai_key
    ```
3.  **Install Dependencies**:
    Open your terminal in the project folder and run:
    ```bash
    npm install
    ```
4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:3000` (or the port specified in your console).

5.  **Run Genkit (AI Debugging)**:
    To test and explore the AI flows (Motivation, Diet, Workouts):
    ```bash
    npm run genkit:dev
    ```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS with custom HSL theme
- **UI Components**: Radix UI + ShadCN
- **AI Integration**: Genkit with Google Gemini 2.5 Flash
- **Backend**: Firebase Auth & Firestore
- **Animations**: Framer Motion

## Project Structure

- `src/app`: Next.js pages and layouts.
- `src/ai`: Genkit AI flows and configuration.
- `src/components/ui`: Reusable ShadCN components.
- `src/lib`: Firebase and utility configurations.
