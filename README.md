# EventHive – Event Booking API

A RESTful Event Booking API built with Node.js, Express.js, TypeScript, and PostgreSQL. Users can register, log in, create events, explore available events, book tickets, and manage their bookings.

## 🚀 Live Deployment

- **Live API URL:** https://event-hive-mrm.vercel.app/
- **GitHub Repository:** https://github.com/mahafujur80/EventHive-L2A2
- **Interview Video:** https://drive.google.com/drive/folders/14k9eTJLcevob5e3up-_DEeGHQQoyLGeb?usp=sharing

## 🛠️ Technologies Used

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Neon Database
- JSON Web Token (JWT)
- bcryptjs
- dotenv

## ✨ Core Features

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based access control (Attendee and Organizer).
- Create and manage events.
- Browse and search events.
- Book event tickets.
- View personal bookings.
- Cancel bookings.
- Automatically restore available seats after cancellation.
- PostgreSQL transactions for safe booking cancellation.

## 📦 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mahafujur80/EventHive-L2A2
cd EventHive
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
```

See `.env.example` for the required environment variables.

### 4. Run the Development Server

```bash
npm run dev
```

The server will start at:

```text
http://localhost:5000
```

## 🔐 Authentication

EventHive uses JWT-based authentication.

After successful login, the API returns an access token.

For protected endpoints, include the token in the request header:

```http
Authorization: YOUR_ACCESS_TOKEN
```

### User Roles

| Role | Permissions |
|---|---|
| attendee | Browse events, book tickets, view and cancel own bookings |
| organizer | Create events, manage own events, book tickets and manage own bookings |

## 📚 API Documentation

**Base URL:**

```text
/api/v1
```

### 1. Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/signup` | Public |
| POST | `/api/v1/auth/login` | Public |

#### Register User

**Request Body:**

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

Available roles: `attendee`, `organizer`.

If role is not provided, the default role is `attendee`.

#### Login User

**Request Body:**

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

Successful login returns an access token and user information.

### 2. Events

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/v1/events` | Public |
| GET | `/api/v1/events/:id` | Public |
| POST | `/api/v1/events` | Organizer |
| PATCH | `/api/v1/events/:id` | Event Owner (Organizer) |

#### Create Event

**Request Body:**

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500
}
```

The available seats are initialized automatically based on total seats.

#### Update Event

**Endpoint:**

```http
PATCH /api/v1/events/:id
```

Only the event owner can update the event.

Partial updates are supported. When total seats are updated, available seats are recalculated based on confirmed bookings.

### 3. Bookings

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/bookings` | Authenticated User |
| GET | `/api/v1/bookings` | Authenticated User |
| PATCH | `/api/v1/bookings/:id/cancel` | Booking Owner |

#### Create Booking

**Request Body:**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

The API calculates the total price using the event price and requested ticket quantity.

#### Get My Bookings

```http
GET /api/v1/bookings
```

Returns the authenticated user's bookings, including event information.

#### Cancel Booking

```http
PATCH /api/v1/bookings/:id/cancel
```

Only the booking owner can cancel their booking.

When a booking is cancelled:
- Booking status changes to `cancelled`.
- Available event seats are restored.
- Both database updates are handled within a transaction.

## ⚠️ Error Handling

The API uses appropriate HTTP status codes.

| Status Code | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |


## 👨‍💻 Author

**Mahafujur Rahman Munna**

- GitHub: [mahafujur80](https://github.com/mahafujur80)

---

*EventHive – Event Booking API*
