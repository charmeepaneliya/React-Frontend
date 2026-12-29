# 🔐 Firebase Authentication – React.js

A simple and responsive authentication application built using **React.js and Firebase Authentication**. This project allows users to create an account, log in with email and password, and authenticate using their Google account.

## 🌐 Live Demo

[View Live Project](https://fir-auth21-1c01b.web.app)

## 🚀 Features

- **Email & Password Login** – Login using registered email and password.
- **User Registration** – Create a new account using email and password.
- **Google Authentication** – Sign in with a Google account using Firebase Popup Authentication.
- **Login & Sign Up Toggle** – Switch between login and registration forms.
- **Form Validation** – Required fields and email input validation.
- **Responsive UI** – Clean authentication interface using React-Bootstrap.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| JavaScript (ES6+) | Application logic |
| Firebase Authentication | User authentication |
| React-Bootstrap | UI components |
| Bootstrap 5 | Styling |
| Vite | Development and build tool |

## 📂 Project Structure

```text
21_firebase_auth/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Auth.jsx
│   │
│   ├── config/
│   │   └── firebase.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/charmeepaneliya/React-Frontend.git
```

**2. Navigate to the project folder**

```bash
cd React-Frontend/21_firebase_auth
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure Firebase**

- Create a project in [Firebase Console](https://console.firebase.google.com/).
- Register your web application.
- Enable Email/Password authentication.
- Enable Google authentication.
- Get your Firebase configuration details.

**5. Create a `.env` file**

Add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**6. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔑 Authentication Methods

### 1. Email & Password Authentication

Firebase provides two methods:

- `createUserWithEmailAndPassword()` – Creates a new user account.
- `signInWithEmailAndPassword()` – Authenticates an existing user.

### 2. Google Authentication

The project uses:

- `GoogleAuthProvider()` – Creates a Google authentication provider.
- `signInWithPopup()` – Opens a Google sign-in popup.

## 📚 Learning Outcomes

Through this project, I learned:

- How to integrate Firebase with React.js.
- How to configure Firebase Authentication.
- How to implement Email and Password Authentication.
- How to implement Google Sign-In.
- How to manage form inputs using React useState.
- How to handle asynchronous authentication functions.
- How to use React-Bootstrap components.

## 👩‍💻 Developer

**Charmee Paneliya**

- GitHub: [charmeepaneliya](https://github.com/charmeepaneliya)
- LinkedIn: [Charmee Paneliya](https://www.linkedin.com/in/charmee-paneliya-19552538a/)

---

⭐ If you find this project helpful, feel free to explore the repository!
