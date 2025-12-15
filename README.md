# Everest Academy Attendance System

A universal cloud-based staff attendance application built for Everest Academy. This system features biometric verification via selfie check-ins, an administrative dashboard for real-time monitoring, and AI-powered daily reporting.

## Features

- **Staff Portal**: 
  - Secure login system.
  - "Selfie" camera verification for Check-in and Check-out.
  - Personal attendance history and status tracking.
- **Admin Dashboard**:
  - Live feed of staff attendance.
  - Visual charts for daily attendance distribution.
  - Staff directory management (Add/Remove/Edit staff).
  - **AI Smart Insights**: Generates concise executive summaries of daily attendance using Google Gemini models.
- **Offline Capable**: Uses local storage for data persistence (simulating a database).
- **Responsive Design**: Works seamlessly on desktop and mobile devices.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **AI**: Google GenAI SDK (Gemini 2.5 Flash)
- **Icons**: Lucide React
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/everest-academy-attendance.git
   cd everest-academy-attendance
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   - Copy the example environment file:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and add your Google Gemini API key:
     ```
     API_KEY=your_actual_api_key_here
     ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Usage

### Default Login Credentials
The system comes pre-loaded with mock data for testing:

- **Admin Access**: 
  - Email: `admin@everest.edu`
  - (Any password will work in this demo version)

- **Staff Access**:
  - Email: `staff@everest.edu`
  - Email: `sarah@everest.edu`

## Deployment

To build the project for production:

```bash
npm run build
```

The output files will be in the `dist` directory, ready to be deployed to Netlify, Vercel, or any static site host.

## License

MIT
