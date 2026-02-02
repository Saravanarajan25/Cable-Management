# Cable Bill Manager

A full-stack application for managing cable TV subscriptions and payments with a React frontend and Node.js backend.

## 🚀 Features

- **Dashboard** - Real-time statistics showing total homes, paid/unpaid counts
- **Add Home** - Register new cable subscribers
- **Search Home** - Find homes by ID and view payment status
- **Monthly Reports** - Filter and view payment reports by month, year, and status
- **Excel Export** - Download payment reports as Excel files
- **Authentication** - Secure JWT-based login system

## 📁 Project Structure

```
cablepay-manager-main/
├── backend/              # Node.js + Express + SQLite backend
│   ├── routes/          # API route handlers
│   ├── middleware/      # Authentication middleware
│   ├── database.js      # SQLite database setup
│   ├── server.js        # Express server
│   ├── seed.js          # Database seeding script
│   └── package.json     # Backend dependencies
│
└── src/                 # React + Vite frontend
    ├── components/      # Reusable UI components
    ├── contexts/        # React contexts (Auth)
    ├── hooks/           # Custom hooks (useHomes, usePayments)
    ├── pages/           # Page components
    ├── lib/             # Utilities (API client)
    └── ...
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **SQLite** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **ExcelJS** - Excel file generation

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Routing

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Install Frontend Dependencies

```bash
cd cablepay-manager-main
npm install
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Seed the Database

```bash
cd backend
npm run seed
```

This creates:
- Admin user (username: `admin`, password: `admin123`)
- 15 sample homes
- Sample payment data for the current month

### 4. Start the Backend Server

```bash
cd backend
npm start
```

Backend will run on `http://localhost:3001`

### 5. Start the Frontend

Open a new terminal:

```bash
cd cablepay-manager-main
npm run dev
```

Frontend will run on `http://localhost:5174` (or another port if 5174 is busy)

## 🔑 Default Login Credentials

- **Username:** admin
- **Password:** admin123

## 📡 API Endpoints

### Authentication
- `POST /api/login` - Login with username and password

### Homes
- `GET /api/homes/:homeId` - Get home details with payment status
- `POST /api/homes` - Create new home

### Payments
- `POST /api/payments/mark-paid` - Mark payment as paid
- `PUT /api/payments/mark-unpaid` - Mark payment as unpaid
- `GET /api/payments?month=X&year=Y&status=paid|unpaid` - Get filtered payments

### Dashboard
- `GET /api/dashboard/stats?month=X&year=Y` - Get dashboard statistics

### Export
- `GET /api/export/payments?month=X&year=Y&status=all|paid|unpaid` - Export to Excel

## 🗄️ Database Schema

### Users
- `id` - Primary key
- `username` - Unique username
- `password` - Hashed password

### Homes
- `id` - Primary key
- `home_id` - Unique home identifier
- `customer_name` - Customer name
- `phone` - Phone number
- `set_top_box_id` - Set-top box ID
- `monthly_amount` - Monthly subscription fee
- `created_at` - Creation timestamp
- `updated_at` - Update timestamp

### Payments
- `id` - Primary key
- `home_id` - Foreign key to homes
- `month` - Payment month (1-12)
- `year` - Payment year
- `status` - Payment status ('paid' or 'unpaid')
- `paid_date` - Date when marked as paid
- `created_at` - Creation timestamp
- `updated_at` - Update timestamp

## 🎯 Usage

1. **Login** - Use the default credentials to sign in
2. **View Dashboard** - See real-time statistics for the current month
3. **Add Home** - Register new cable subscribers
4. **Search Home** - Look up homes by ID and manage payments
5. **Mark Payments** - Toggle between paid/unpaid status
6. **View Reports** - Filter payments by month, year, and status
7. **Export Data** - Download Excel reports

## ✨ Key Features

- **Real-time Updates** - Dashboard stats update instantly when payments change
- **No Page Refresh** - All actions work seamlessly without manual refresh
- **Responsive Design** - Works on desktop and mobile devices
- **Secure Authentication** - JWT-based authentication with token storage
- **Data Persistence** - SQLite database for reliable data storage

## 🔧 Configuration

### Backend (.env)
```
PORT=3001
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001/api
```

## 📝 Notes

- The SQLite database file (`cablepay.db`) is created in the `backend/database` directory
- All API routes except `/api/login` require JWT authentication
- Tokens are stored in localStorage and valid for 24 hours
- Payment records are never deleted, only status is toggled

## 🐛 Troubleshooting

**Backend not starting?**
- Make sure port 3001 is not in use
- Check that all dependencies are installed (`npm install`)

**Frontend can't connect to backend?**
- Verify backend is running on port 3001
- Check VITE_API_URL in frontend `.env` file
- Clear browser cache and localStorage

**Login not working?**
- Make sure you ran `npm run seed` in the backend directory
- Use credentials: admin / admin123

## 📄 License

This project is for educational and demonstration purposes.
