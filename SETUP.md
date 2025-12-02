# WAODI – Video Generator Setup Guide

## Quick Start with SQLite

### Prerequisites
- Node.js 18+ and pnpm (or npm/yarn)
- No database server needed! SQLite runs locally.

### Installation

1. **Install dependencies:**
   \`\`\`bash
   pnpm install
   \`\`\`

2. **Initialize the database:**
   \`\`\`bash
   cd backend
   pnpm db:init
   \`\`\`
   This creates a `waodi.db` file in the backend directory.

3. **Start development servers:**
   \`\`\`bash
   # Terminal 1: Backend (runs on http://localhost:3001)
   cd backend
   pnpm dev

   # Terminal 2: Frontend (runs on http://localhost:5173)
   cd frontend
   pnpm dev
   \`\`\`

4. **Open browser:**
   Navigate to `http://localhost:5173`

### What Changed

- **Database:** PostgreSQL → SQLite (better-sqlite3)
- **Location:** `backend/waodi.db` (local file, no server needed)
- **Init:** Auto-runs on first startup, creates tables automatically
- **Schema:** Compatible with SQLite (TEXT UUIDs, JSON strings)

### File Structure

\`\`\`
backend/
├── src/
│   ├── db/
│   │   ├── init.ts           ← Initialize database
│   │   ├── pool.ts           ← SQLite connection
│   │   └── schema.sql        ← Table definitions
│   ├── services/
│   │   └── videoService.ts   ← CRUD operations (SQLite queries)
│   └── routes/
│       └── videos.ts         ← API endpoints
└── waodi.db                  ← Auto-generated SQLite database

frontend/
├── src/
│   ├── pages/
│   │   ├── GeneratePage.tsx  ← 4 form tabs (Basic, Pro, Storyboard, Duplicate)
│   │   └── HistoryPage.tsx   ← Video list & playback
│   └── components/
│       ├── forms/            ← Form components
│       ├── video/            ← Video player & cards
│       └── layout/           ← Sidebar, header
\`\`\`

### Environment Variables

**Backend (.env or default):**
\`\`\`
PORT=3001
DATABASE_PATH=./waodi.db
NODE_ENV=development
AI_API_KEY=mock-key
AI_API_URL=https://api.example.com/video
\`\`\`

**Frontend (vite.config.ts handles proxy):**
\`\`\`
VITE_API_URL=http://localhost:3001/api
\`\`\`

### Integration with Real AI API

The backend has an abstraction layer for AI integration:

**File:** `backend/src/services/aiService.ts`

Currently mocked, but ready for real integration:
\`\`\`typescript
export class AIService {
  static async generateBasic(params: CreateBasicVideoRequest) {
    // Replace this with your Sora/Runway API call
    const response = await fetch("https://your-ai-api.com/generate", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.aiApiKey}` },
      body: JSON.stringify(params),
    })
    return { jobId: "external-job-id" }
  }
  
  static async pollJobStatus(jobId: string) {
    // Poll for completion
  }
}
\`\`\`

### Troubleshooting

**"module not found" errors:**
\`\`\`bash
pnpm install
\`\`\`

**Database locked:**
Close all other connections and restart:
\`\`\`bash
rm backend/waodi.db
pnpm db:init
\`\`\`

**CORS errors:**
Make sure frontend proxy points to backend (`vite.config.ts`).

### Next Steps

1. Replace mocked AI calls with real API (Sora, Runway, etc.)
2. Add authentication (JWT, Supabase)
3. Deploy frontend to Vercel, backend to Node.js host
4. For production, migrate to PostgreSQL (schema is compatible)

---

Happy building! 🚀
