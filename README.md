# EyeROV Equipment Tracker

A full-stack Equipment Tracker web application built for the **EyeROV Technologies Full Stack Developer Internship** assignment. It provides JWT-authenticated equipment inventory management with full CRUD operations, MySQL persistence, and real-time status synchronization across all connected browser tabs using Socket.IO.

---

## Project Overview & Features

- **JWT Authentication & Protected Routes:** Login flow with `sessionStorage` token persistence, automatic session restoration (`/api/auth/me`), and route protection (`ProtectedRoute`).
- **Role-Based User Management:** Supports `ADMIN` and `USER` roles; only authenticated admins can register new users (`/api/auth/register`), with an initial admin setup script (`createAdmin.js`).
- **Equipment Inventory Dashboard:** View all equipment records along with live summary statistics (`Available`, `In Use`, `Maintenance`, and total count).
- **Full CRUD Operations:** Add new equipment, edit existing equipment details, update equipment status inline, and delete equipment records.
- **Search & Filter:** Filter equipment in real time by name, type, or status.
- **Real-Time Multi-Tab Synchronization:** Updating an equipment item's status (either inline in the table or via the Edit modal) persists the change in MySQL and broadcasts `equipment:statusChanged` via Socket.IO so every open browser tab updates immediately without a page refresh.
- **Resilient Socket Handling:** Automatic reconnection, connection error logging, duplicate listener prevention, and clean listener teardown on component unmount.

---

## Technologies Used

### Frontend
- **React 19** + **Vite 8**
- **React Router DOM 7** (client-side routing & protected routes)
- **Axios** (REST API client)
- **Socket.IO Client** (`socket.io-client`)
- **Lucide React** (icons)

### Backend
- **Node.js** + **Express.js 5**
- **Socket.IO** (`socket.io`)
- **MySQL2** (`mysql2`)
- **JSON Web Token** (`jsonwebtoken`) & **bcrypt** (authentication & password hashing)
- **CORS** & **dotenv**
- **Nodemon** (development auto-reload)

### Database
- **MySQL**

---

## Project Folder Structure

```text
EyeROV-Equipment-Tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── equipmentController.js
│   │   ├── middleware/
│   │   │   ├── adminMiddleware.js
│   │   │   └── authMiddleware.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── equipmentRoutes.js
│   │   ├── scripts/
│   │   │   └── createAdmin.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   └── equipmentService.js
│   │   ├── sockets/
│   │   │   └── equipmentSocket.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── database/
│   └── schema.sql
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Equipment.jsx
│   │   │   ├── EquipmentForm.jsx
│   │   │   ├── EquipmentTable.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── hooks/
│   │   │   └── useEquipment.js
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Login.jsx
│   │   ├── services/
│   │   │   ├── AuthApi.js
│   │   │   ├── authService.js
│   │   │   ├── equipmentApi.js
│   │   │   └── socket.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── AuthContext.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

---

## MySQL Database Setup

1. Ensure MySQL Server is installed and running locally.
2. Run the schema script located at `database/schema.sql` using the MySQL CLI or MySQL Workbench:

```bash
mysql -u root -p < database/schema.sql
```

This creates the `eyerov_equipment_tracker` database with two tables:

- **`equipment`**: `id`, `name`, `type`, `status` (`'Available'`, `'In Use'`, `'Maintenance'`), `created_at`, `updated_at`
- **`users`**: `id`, `name`, `email` (unique), `password_hash`, `role` (`'ADMIN'`, `'USER'`), `created_at`, `updated_at`

---

## Backend & Frontend Installation

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (using `backend/.env.example` as a starting point, plus `JWT_SECRET` and admin seed variables), then create the initial admin user:

```bash
node src/scripts/createAdmin.js
```

Start the backend server:

```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The backend runs on `http://localhost:5000` by default.

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` (see Environment Variables below), then start the Vite development server:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

Other frontend scripts:
```bash
npm run lint     # Run oxlint
npm run build    # Build production bundle to frontend/dist
```

---

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=eyerov_equipment_tracker
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret

# Used when running backend/src/scripts/createAdmin.js
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_password_min_12_chars
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

> **Note:** Both `VITE_API_URL` and `VITE_SOCKET_URL` fall back to `http://localhost:5000/api` and `http://localhost:5000` respectively if not set.

---

## API Endpoints

### Health Check
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | API health check (`http://localhost:5000/`) |

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description | Request Body |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT | `{ "email": "...", "password": "..." }` |
| `GET` | `/api/auth/me` | Authenticated | Get currently logged-in user | — |
| `POST` | `/api/auth/register` | Admin only | Register a new user | `{ "name": "...", "email": "...", "password": "...", "role": "USER" }` |

### Equipment (`/api/equipment`) — All routes require `Authorization: Bearer <token>`
| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/equipment` | Get all equipment ordered by `created_at DESC` | — |
| `GET` | `/api/equipment/:id` | Get a single equipment record by ID | — |
| `POST` | `/api/equipment` | Add a new equipment item | `{ "name": "...", "type": "...", "status": "Available" }` |
| `PUT` | `/api/equipment/:id` | Update equipment details and status | `{ "name": "...", "type": "...", "status": "In Use" }` |
| `PATCH` | `/api/equipment/:id/status` | Update only equipment status | `{ "status": "Maintenance" }` |
| `DELETE` | `/api/equipment/:id` | Delete an equipment item | — |

**Valid `status` values:** `Available`, `In Use`, `Maintenance`

---

## Socket.IO Real-Time Functionality

1. **Server Attachment (`backend/src/server.js`):** Socket.IO is attached to the Node `http.Server` and stored on the Express app (`app.set("io", io)`), with connection/error lifecycle handlers initialized in `backend/src/sockets/equipmentSocket.js`.
2. **Database-First Broadcast (`backend/src/controllers/equipmentController.js`):** When `PATCH /api/equipment/:id/status` or `PUT /api/equipment/:id` succeeds in MySQL, the controller retrieves `io` via `req.app.get("io")` and emits:
   - **Event:** `equipment:statusChanged`
   - **Payload:** The updated equipment row from MySQL.
3. **Client Synchronization (`frontend/src/services/socket.js` & `frontend/src/hooks/useEquipment.js`):**
   - Connects to `VITE_SOCKET_URL` with automatic reconnection enabled.
   - Subscribes to `equipment:statusChanged`, updating React state immutably for the matching equipment `id`.
   - Refreshes inventory on socket `reconnect` (`socket.io.on("reconnect", ...)`) and logs `connect_error` events.
   - Prevents duplicate listeners via `socket.off(...)` before registering and cleans up all listeners and disconnects on unmount.

---

## Screenshots & Demo Instructions

### Screenshots
> Add screenshots of your Login page, Dashboard, and real-time multi-tab sync here (for example, in a `docs/` folder):
> - `Login Page`
> - `Dashboard Overview`
> - `Add / Edit Equipment Modal`
> - `Real-Time Multi-Tab Status Sync`

### Real-Time Multi-Tab Demo Instructions

1. Start MySQL and import `database/schema.sql`.
2. Run `node src/scripts/createAdmin.js` inside `backend/` to create your admin account.
3. Start the backend (`cd backend && npm run dev`) and frontend (`cd frontend && npm run dev`).
4. Open `http://localhost:5173` in **two separate browser tabs** (Tab 1 and Tab 2) and sign in on both tabs.
5. Add an equipment item if the table is empty.
6. In **Tab 1**, change an item's status using the **Change Status** dropdown (e.g., `Available` → `In Use`).
7. Observe **Tab 2**: the status badge, dropdown value, and summary cards update **immediately without refreshing**.
8. Refresh both **Tab 1** and **Tab 2** to confirm the updated status persists in MySQL.
