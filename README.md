# Jadpoad Kalyan Portfolio

Premium full-stack portfolio website generated only from the resume facts in `frontend/public/Kalyan_Resume_Final_v3.pdf`.

## Stack

- Frontend: Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion, Shadcn-style UI, Lucide Icons
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Email: Nodemailer with Gmail SMTP
- Deployment: Vercel for frontend, Render for backend

## Setup

Install dependencies from the repository root:

```bash
npm install
```

Create environment files:

```bash
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
```

Important backend variables:

- `MONGODB_URI`: MongoDB Atlas connection string
- `GMAIL_USER`: Gmail address used for SMTP
- `GMAIL_APP_PASSWORD`: Gmail app password, not the regular Gmail password
- `OWNER_EMAIL`: defaults to `kalyanjadpoad@gmail.com`
- `JWT_SECRET`: long random string for admin sessions
- `ADMIN_USERNAME` and `ADMIN_PASSWORD`: admin login credentials
- `ADMIN_PASSWORD_HASH`: optional bcrypt hash for production

Run locally:

```bash
npm run dev:backend
npm run dev:frontend
```

Frontend runs on `http://localhost:3000`. Backend runs on `http://localhost:5000`.

## Deployment

### Vercel Frontend

1. Set the Vercel project root to `frontend`.
2. Add `NEXT_PUBLIC_API_URL` with your Render backend URL.
3. Deploy.

### Render Backend

1. Create a Web Service with root directory `backend`.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add all variables from `backend/.env.example`.

## Admin

Open `/admin` on the deployed frontend. Login uses `ADMIN_USERNAME` and `ADMIN_PASSWORD` configured on the backend. The frontend stores the returned token in the browser and uses it for message management.

## Content Integrity

The site content is limited to resume-extracted facts. Project-specific repository and live demo URLs were not present in the resume, so the project cards link only to the resume-listed GitHub profile and mark demos as not listed.
