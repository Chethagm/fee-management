# EduPay — Fee Management System
## Setup & Installation Guide

---

## 📁 Project Structure

```
mini project/
├── index.html                  ← Login / Register page
├── admin/
│   └── dashboard.html          ← Admin dashboard (all pages)
├── student/
│   └── dashboard.html          ← Student dashboard
├── api/
│   ├── config.php              ← DB config & helpers
│   ├── auth.php                ← Login / Register / Logout API
│   ├── payments.php            ← Fee payments CRUD API
│   └── students.php            ← Students CRUD API
├── css/
│   └── style.css               ← Full stylesheet
├── js/
│   ├── auth.js                 ← Login/register page JS
│   ├── admin.js                ← Admin dashboard JS
│   └── student.js              ← Student dashboard JS
└── database/
    └── fee_management.sql      ← MySQL schema + sample data
```

---

## ⚙️ Requirements

- **XAMPP / WAMP / LAMP** (Apache + PHP 7.4+ + MySQL)
- A modern web browser (Chrome, Firefox, Edge)

---

## 🚀 Setup Steps

### Step 1 — Copy Project to XAMPP
Copy the entire `mini project` folder into:
```
C:\xampp\htdocs\mini project\
```

### Step 2 — Import Database
1. Open your browser and go to: `http://localhost/phpmyadmin`
2. Click **"New"** to create a new database (or it will be auto-created)
3. Click **"Import"** tab
4. Choose file: `database/fee_management.sql`
5. Click **"Go"**

### Step 3 — Configure Database (if needed)
Open `api/config.php` and update if your MySQL credentials differ:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');       // your MySQL username
define('DB_PASS', '');           // your MySQL password
define('DB_NAME', 'fee_management');
```

### Step 4 — Start XAMPP
- Start **Apache** and **MySQL** in XAMPP Control Panel

### Step 5 — Open the App
Visit: `http://localhost/mini%20project/index.html`

---

## 🔑 Demo Login Credentials

> **Default password for all accounts: `password`**

| Role    | Email                | Password   |
|---------|----------------------|------------|
| Admin   | admin@school.com     | password   |
| Student | alice@student.com    | password   |
| Student | bob@student.com      | password   |
| Student | carol@student.com    | password   |

---

## ✨ Features

### 👤 Authentication
- Login & Register for **Admins** and **Students**
- Role-based access control (PHP session-based)
- Password hashing with bcrypt

### 🛡️ Admin Features
- **Dashboard** — Stats: total collected, pending dues, students count, transactions
- **All Payments** — Full table with search, filter by status/date range
- **Record Payment** — Add new fee transaction with receipt auto-generation
- **Edit Payment** — Update amount, date, method, type, notes
- **Delete Payment** — With confirmation dialog
- **Manage Students** — View all students with payment summaries
- **Edit/Delete Students** — Full CRUD

### 🎓 Student Features
- **Overview** — Welcome banner, payment summary cards, recent transactions
- **Payment History** — All transactions with search & filter
- **Pending Dues** — View only transactions with due amounts
- **My Profile** — Account info + payment statistics

### 💾 Database
- `users` — Admin and student accounts
- `fee_transactions` — All payment records with timestamps
- `fee_structure` — Reference fee amounts

---

## 🎨 Tech Stack

| Layer    | Technology            |
|----------|-----------------------|
| Frontend | HTML5, CSS3, JavaScript (Vanilla) |
| Backend  | PHP 7.4+              |
| Database | MySQL                 |
| Icons    | Font Awesome 6.5      |
| Fonts    | Google Fonts (Outfit) |

---

## 🔄 CRUD Operations

| Resource  | Create | Read | Update | Delete |
|-----------|--------|------|--------|--------|
| Users     | ✅ Register | ✅ Login check | ✅ Admin edits | ✅ Admin deletes |
| Payments  | ✅ Record | ✅ All / by student | ✅ Edit modal | ✅ Delete |
| Students  | ✅ Register | ✅ Manage page | ✅ Edit modal | ✅ Delete |
