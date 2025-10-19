# PitchCraft - Setup Notes

## Google OAuth Setup (Optional)

If you want to enable Google OAuth login, please follow these steps:

1. Visit the Supabase documentation at: https://supabase.com/docs/guides/auth/social-login/auth-google
2. Follow the instructions to set up Google OAuth provider in your Supabase project
3. Once configured, users will be able to log in with their Google accounts using the "Continue with Google" button on the login page

**Note:** Without completing the Google OAuth setup, the "Continue with Google" button will show a "provider is not enabled" error. Regular email/password authentication will work without any additional configuration.

## Features

✨ **Landing Page**
- Animated hero section with particle effects
- Clear call-to-action buttons
- Showcase of PitchCraft capabilities

🔐 **Authentication**
- Email/Password sign up and login
- Google OAuth support (requires setup)
- Secure session management with Supabase

📊 **Dashboard**
- View all saved pitches
- Quick access to create new pitches
- Delete unwanted pitches

🎨 **Pitch Generation**
- AI-powered pitch creation
- Customizable industry and tone
- Target audience specification

🖼️ **Generated Pitch Display**
- Dynamic visual content based on startup idea
- Professional pitch structure with:
  - Hero message
  - Elevator pitch
  - Problem/Solution breakdown
  - Target audience persona
  - Suggested color palette
  - Logo concept ideas
- Contextual imagery that adapts to the business concept
- Export functionality (PDF export coming soon)

👤 **Profile Management**
- View user information
- Account details and member since date

## Color Scheme

- **Primary:** Gold (#FFD700)
- **Accent:** Yellow (#F9D923)  
- **Background:** Black (#000000)
- **Theme:** Futuristic, minimal, premium

## Technology Stack

- **Frontend:** React with TypeScript
- **Styling:** Tailwind CSS with custom black/gold theme
- **Animations:** Motion (Framer Motion)
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Backend:** Supabase (Auth + Edge Functions + KV Storage)
- **Images:** Unsplash integration for contextual visuals

## User Flow

1. **Landing Page** → User clicks "Get Started"
2. **Sign Up** → Create account with name, email, password
3. **Login** → Email/password or Google OAuth
4. **Dashboard** → View saved pitches and create new ones
5. **Create Pitch** → Fill in startup details (name, description, industry, audience, tone)
6. **AI Generation** → AI generates comprehensive pitch with visuals
7. **View Pitch** → See full pitch deck with contextual images and branding
8. **Actions** → Regenerate, save, or export pitch

## Notes

- The app uses Supabase KV store for pitch storage
- Each pitch is associated with the authenticated user
- Images are contextually selected based on the startup's industry and description
- The visual theme (images, colors) dynamically adapts to reflect each unique business concept
- All pitches are automatically saved to the user's dashboard

---

**PitchCraft – Empowering Every Idea**
