# ZANA - NOVA BANK Online Bank Account Opening Application

A professional, modern, responsive **Online Bank Account Opening Application System** built with **React.js** and **Firebase**.

> **Educational Prototype Disclaimer:** **NOVA BANK** (Project **ZANA**) is an **educational prototype** built for learning and demonstration purposes only. It is **not** a real banking service, does **not** perform real KYC verification, and does **not** open actual bank accounts.

---

## Tech Stack

- **Frontend:** React 18, Vite, React Router DOM v6, Tailwind CSS, Lucide React
- **Backend (Firebase):**
  - **Firebase Authentication** (Email/Password registration, email verification, password reset, custom claims for admin access)
  - **Cloud Firestore** (`users` and `applications` collections with server timestamps)
  - **Firebase Storage** (permitted document uploads restricted to PDF/JPG/PNG/WEBP up to 5 MB)

---

## Project Structure

```text
zaana/
├── .env.example
├── firebase.json
├── firestore.rules
├── firestore.indexes.json
├── storage.rules
├── scripts/
│   └── setAdminClaim.mjs          # Trusted backend script for setting admin custom claims
├── public/
│   └── logo.svg
└── src/
    ├── assets/
    ├── components/
    │   ├── common/                # Alert, Button, Checkbox, Footer, FormSection, Input, Loader, Navbar, ProgressBar, ProtectedRoute, Select, StatusBadge, Textarea
    │   └── forms/                 # Multi-step application form (Steps 1–7)
    ├── context/                   # AuthContext, ApplicationContext
    ├── firebase/                  # config.js
    ├── hooks/                     # useAuth.js
    ├── layouts/                   # MainLayout, AuthLayout, DashboardLayout
    ├── pages/                     # Home, Login, Register, ForgotPassword, Dashboard, Profile, Success, ApplicationDetails, Admin, NotFound
    ├── services/                  # authService, applicationService, storageService
    ├── utils/                     # constants, formatDate, validation
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

---

## Quick Start & Firebase Setup

### 1. Install Dependencies

```bash
cd zaana
npm install
```

### 2. Create a Firebase Project

1. Open the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Under **Project Settings > General > Your apps**, register a **Web app (`</>`)** and copy the Firebase SDK configuration values.
3. In the Firebase Console, enable:
   - **Authentication** > Sign-in method > **Email/Password**
   - **Cloud Firestore** > Create database
   - **Firebase Storage** > Get started

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

> **Security:** Never place Firebase Admin SDK credentials or service account JSON files in the frontend codebase or `.env` variables prefixed with `VITE_`.

### 4. Deploy Firestore & Storage Security Rules

You can deploy the included rules and indexes via Firebase CLI:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
```

Or copy the contents of [`firestore.rules`](./firestore.rules) and [`storage.rules`](./storage.rules) into the Firebase Console Rules tabs.

### 5. Grant Admin Access (Trusted Backend Authorization)

Admin access at `/admin` is enforced by **Firebase Auth Custom Claims (`admin: true`)** and **Cloud Firestore Security Rules** (`request.auth.token.admin == true`), not frontend-only checks.

To promote a registered user to admin from a trusted machine:

1. Download a Service Account key from **Firebase Console > Project Settings > Service accounts**.
2. Set `GOOGLE_APPLICATION_CREDENTIALS` to that JSON path.
3. Run:

```bash
node scripts/setAdminClaim.mjs <USER_UID> true
```

4. Sign out and sign back in as that user so the updated ID token claim takes effect.

### 6. Run the Development Server

```bash
npm run dev
```

Open `http://localhost:5173`.

---

## Security Controls Implemented

- **User Isolation:** Firestore rules ensure users can only read their own `users/{uid}` and `applications/{applicationId}` records.
- **No Sensitive Banking Secrets Stored:** No passwords, full Aadhaar numbers, OTPs, card numbers, CVVs, or banking PINs are collected or stored.
- **Status Integrity:** Only users with the backend-assigned `admin: true` custom claim can update `applicationStatus` (`Pending`, `Under Review`, `Approved`, `Rejected`).
- **Duplicate Submission Guard:** Prevents submitting a duplicate active (`Pending` or `Under Review`) application and locks the submit action while in-flight.
- **Upload Restrictions:** Both frontend validation and `storage.rules` restrict uploads to PDF, JPG, PNG, and WEBP files up to 5 MB.
- **Explicit Consent:** Requires privacy consent before collecting personal information and Terms + Declaration acceptance before final submission.
