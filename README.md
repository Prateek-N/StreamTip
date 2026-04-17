<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/zap.svg" width="80" height="80" alt="StreamTip Logo">
  
  <h1 align="center">StreamTip India</h1>
  
  <p align="center">
    <strong>Monetize your stream without limits.</strong><br/>
    India's ultimate live-streaming tipping platform, powered by instant UPI payments and real-time OBS alerts.
  </p>

  <p align="center">
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#architecture">Architecture</a>
  </p>
  
  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="Prisma" />
    <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Razorpay-02042B?style=for-the-badge&logo=razorpay&logoColor=white" alt="Razorpay" />
  </p>
</div>

---

## ⚡ Features

- **🚀 UPI & Local Payments:** Integrated with Razorpay to accept tips via GPay, PhonePe, Paytm, and all major Indian payment methods.
- **🟢 Real-Time OBS Alerts:** Built with Supabase Realtime / WebSockets. Animations pop up on the streamer's OBS exactly when the payment is captured.
- **💸 Marketplace Model:** Automated split payments via Razorpay Route. Platform deducts a 5% fee and routes 95% directly to the streamer's linked bank account.
- **🎨 Glassmorphism UI:** A sleek, fully-customized dark mode interface built with Tailwind CSS, tailored for the gaming/streaming community.
- **🔐 Secure Webhooks:** Robust HMAC-SHA256 signature verification to prevent fraudulent tips.

---

## 💻 Tech Stack

### Frontend & API
- **[Next.js 14](https://nextjs.org/)** (App Router)
- **[Tailwind CSS](https://tailwindcss.com/)** for styling and animations
- **[Lucide React](https://lucide.dev/)** for scalable icons

### Backend & Database
- **[Prisma ORM](https://www.prisma.io/)** for type-safe database queries
- **[PostgreSQL](https://www.postgresql.org/)** (Hosted via Supabase)
- **[NextAuth.js](https://next-auth.js.org/)** for secure streamer authentication (Google Provider)

### Integrations
- **[Razorpay API](https://razorpay.com/)** for Payments & Webhooks
- **[Supabase Realtime](https://supabase.com/docs/guides/realtime)** for WebSocket streaming of tip events to the OBS client

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/streamtip-india.git
cd streamtip-india/streamtip
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root folder and add the following keys:
```env
# Database (PostgreSQL via Supabase)
DATABASE_URL="postgres://your_supabase_db_url"
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your_anon_key"

# Razorpay (Test Environment)
RAZORPAY_KEY_ID="rzp_test_yourkey"
RAZORPAY_KEY_SECRET="your_razorpay_secret"
RAZORPAY_WEBHOOK_SECRET="your_webhook_secret"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="random_super_secret_string"
GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"
```

### 4. Setup Database
Generate the Prisma client and push the schema to your database.
```bash
npx prisma generate
npx prisma db push
```

### 5. Run the standard development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🏗 System Architecture (Payment Flow)

<details>
<summary>Click to view the end-to-end tip flow</summary>

1. ** Viewer initializes Tip:** Viewer visits `/@streamerName` and fills out the amount and message.
2. ** Order Creation:** The React client calls `POST /api/tips`. The server creates a unique `order_id` via Razorpay API.
3. ** Transaction:** Viewer pays via UPI using the embedded Razorpay Checkout interface.
4. ** Webhook Triggered:** Razorpay successfully captures the payment and POSTs to `/api/webhooks/razorpay` with a secure payload.
5. ** DB Update:** Next.js server validates the HMAC signature, updates the `Tip` status to `CAPTURED` in PostgreSQL.
6. ** Real-time Broadcast:** Supabase detects the `UPDATE` on the `Tip` table and pushes the event over WebSockets to the connected OBS browser source `/alert/[streamerId]`.
7. ** Alert Animated:** The OBS alert instantly bounces onto the screen!
</details>

---

<div align="center">
  <p>Built with ❤️ for Indian Streamers</p>
</div>
