# ChopBasket

ChopBasket is a foodstuff marketplace application that allows customers to browse food products, view product details, add items to a shopping cart, and place orders. Vendors can manage incoming orders and update their order statuses.

## Features

- User registration and login
- JWT-based authentication
- Product catalogue with database-backed products
- Product details and stock availability
- Product search, filtering, and sorting
- Shopping cart with quantity management
- Order placement
- Customer and vendor roles
- Vendor order management
- Order status updates

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Lucide React
- CSS

### Backend
- Python
- Flask
- Flask-SQLAlchemy
- Flask-Migrate
- Flask-JWT-Extended
- PostgreSQL

## Project Structure

```text
chopbasket/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── .env
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── migrations/
│   ├── seed_products.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

*The structure above is illustrative; adjust the folder names to match the actual repository.*

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.12+
- PostgreSQL

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <repository-folder>
```

### 2. Set up the backend

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file with your database and application configuration.

Example:

```env
SECRET_KEY=your-secret-key
JWT_SECRET_KEY=your-jwt-secret
DATABASE_URL=postgresql://username:password@localhost:5432/chopbasket
```

Initialize the database:

```bash
flask db upgrade
```

Seed the products:

```bash
python seed_products.py
```

Start the Flask development server using your configured application entry point.

### 3. Set up the frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/products/` | Retrieve products |
| GET | `/api/products/<id>` | Retrieve product details |
| POST | `/api/orders/` | Place an order |
| GET | `/api/orders/my-orders` | Retrieve customer orders |
| GET | `/api/orders/vendor` | Retrieve vendor orders |
| PATCH | `/api/orders/<id>/status` | Update order status |

Protected endpoints require a valid JWT access token.

## Order Management

Customers can place orders for available products. Vendors can retrieve their incoming orders and update order statuses.

Order status progression:

```text
Pending → Confirmed → Shipped → Delivered
```

## Current Development Status

The application currently includes:

- Database initialization and migrations
- Seeded product catalogue
- Authentication pages
- Product listing and detail pages
- Shopping cart functionality
- Frontend and backend API integration

Some features, including complete checkout authentication handling and token refresh, are still under development.

## Future Improvements

- Refresh-token authentication
- Payment integration
- Vendor product management
- Customer order history
- Order tracking
- Improved validation and error handling
- Production deployment

## License

This project is currently developed for learning and demonstration purposes.