# 🏋️‍♂️ FitnessApp - Modern Fitness Tracking Application

A comprehensive, modern fitness application built with Next.js, React, TypeScript, and Tailwind CSS. Features personalized workout plans, BMI calculation, progress tracking, and a beautiful, responsive UI.

![Fitness App Banner](https://via.placeholder.com/1200x400/2563eb/ffffff?text=FitnessApp+-+Your+Personal+Fitness+Journey)

## ✨ Features

### 🔐 Authentication & User Management
- **Secure Authentication**: User registration and login system
- **Profile Management**: Comprehensive user profile setup
- **Session Persistence**: Stay logged in across browser sessions
- **Multi-step Onboarding**: 3-step user registration process

### 💪 Fitness Tracking
- **Personalized Workout Plans**: AI-generated workout plans based on user preferences
- **Exercise Library**: Comprehensive exercise database with instructions and tips
- **Progress Tracking**: Track workout completion and progress over time
- **BMI Calculator**: Built-in BMI calculation with health insights

### 🎯 Workout Features
- **Video Player Integration**: Watch exercise demonstration videos
- **Real-time Progress**: Track exercise completion during workouts
- **Flexible Scheduling**: Weekly workout schedule with customizable days
- **Equipment Preferences**: Home or gym workout options

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Mode**: Theme switching for better user experience
- **Beautiful Components**: Professionally designed UI components
- **Smooth Animations**: Engaging user interactions and transitions

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DevyaniMarathe/fitness-app.git
   cd fitness-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration (optional for demo mode):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend & Database
- **Authentication**: Mock authentication system (localStorage-based for demo)
- **Database**: Local storage (demo mode) / Supabase (production ready)
- **API**: RESTful API design

### Development Tools
- **Package Manager**: npm/yarn
- **Code Quality**: ESLint, Prettier
- **Version Control**: Git

## 📱 App Screens

### Authentication Flow
- **Login Screen**: Secure user authentication
- **Registration**: 3-step signup process
  - Step 1: Account credentials
  - Step 2: Personal information
  - Step 3: Fitness goals and preferences

### Main Application
- **Dashboard**: BMI calculator and health overview
- **Workout Plans**: Personalized exercise routines
- **Progress Tracker**: Monitor fitness journey
- **Diet Planning**: Nutrition guidance
- **Settings**: User preferences and account management

## 🎯 Key Components

### Authentication System
```typescript
// Mock authentication with localStorage
- User registration and login
- Session management
- Profile creation and updates
- Secure data storage
```

### Workout Plan Generator
```typescript
// Intelligent workout creation
- User preference analysis
- Equipment-based filtering
- Difficulty level adjustment
- Progress tracking integration
```

### Responsive Design
```css
/* Mobile-first approach */
- Breakpoint-based layouts
- Touch-friendly interfaces
- Optimized performance
- Cross-browser compatibility
```

## 🔧 Configuration

### Environment Variables

The app supports both demo mode (localStorage) and production mode (Supabase):

```env
# Demo Mode (default)
# No configuration needed - uses localStorage

# Production Mode (optional)
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Customization Options

- **Workout Preferences**: Home vs Gym workouts
- **Equipment Selection**: Bodyweight, dumbbells, barbells, machines
- **Fitness Goals**: Weight loss, muscle gain, endurance, general fitness
- **Difficulty Levels**: Beginner, intermediate, advanced

## 📊 Features Breakdown

### 🏃‍♂️ Workout Management
- Generate personalized workout plans
- Track exercise completion
- Video player for exercise demonstrations
- Weekly schedule organization
- Progress monitoring

### 📈 Health Tracking
- BMI calculation and tracking
- Progress visualization
- Health insights and recommendations
- Goal setting and monitoring

### 🍎 Nutrition Planning
- Diet plan suggestions
- Calorie tracking
- Nutritional guidance
- Meal planning tools

## 🤝 Contributing

We welcome contributions to improve FitnessApp! Here's how you can help:

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and commit: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Guidelines
- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure responsive design compatibility

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Devyani Marathe**
- GitHub: [@DevyaniMarathe](https://github.com/DevyaniMarathe)
- Project: [fitness-app](https://github.com/DevyaniMarathe/fitness-app)

## 🙏 Acknowledgments

- **shadcn/ui** for beautiful UI components
- **Tailwind CSS** for utility-first styling
- **Next.js** for the amazing React framework
- **Lucide** for consistent iconography

## 📞 Support

If you have any questions or need help with setup, please:
1. Check the [Issues](https://github.com/DevyaniMarathe/fitness-app/issues) page
2. Create a new issue if your question isn't answered
3. Provide as much detail as possible for faster resolution

---

⭐ **If you found this project helpful, please give it a star!** ⭐

Made with ❤️ by Devyani Marathe
