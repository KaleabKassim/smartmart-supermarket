# SmartMart Supermarket 🛒

A modern, responsive e-commerce website for a supermarket with user authentication, admin panel, and database integration.

## Features ✨

### Frontend
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark Mode**: Toggle between light and dark themes
- **User Authentication**: Registration, login, and profile management
- **Shopping Cart**: Add, remove, and modify items with localStorage persistence
- **Product Catalog**: Browse products by category with search functionality
- **Order Management**: View order history and track deliveries

### Backend
- **RESTful API**: Complete API with authentication and authorization
- **SQLite Database**: Lightweight database with proper relationships
- **JWT Authentication**: Secure token-based authentication
- **Admin Panel**: Comprehensive admin dashboard for managing products, orders, and users
- **Security**: Rate limiting, CORS, helmet security headers

### Admin Features
- **Dashboard**: Overview statistics and analytics
- **Product Management**: CRUD operations for products
- **Order Management**: View and update order statuses
- **User Management**: View user details and manage accounts
- **Inventory Tracking**: Monitor stock levels and generate reports
- **Sales Reports**: Detailed sales analytics and export functionality

## Tech Stack 🛠️

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, helmet, cors, express-rate-limit

## Installation & Setup 🚀

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git (for version control)

### Quick Start

#### Option 1: Automated Setup (Recommended)

**Windows:**
```bash
# Double-click push-to-github.bat
# Or run in Command Prompt:
push-to-github.bat
```

**Mac/Linux:**
```bash
# Make script executable
chmod +x push-to-github.sh

# Run the script
./push-to-github.sh
```

#### Option 2: Manual Setup

### 1. Clone the Repository
```bash
git clone https://github.com/KaleabKassim/smartmart-supermarket.git
cd smartmart-supermarket
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
```bash
cp .env.example .env
```
Edit the `.env` file with your configuration:
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key
```

### 4. Initialize Database
```bash
npm run init-db
```
This will create the SQLite database with sample data.

### 5. Start the Server
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

### 6. Access the Application
- **Website**: http://localhost:3000
- **API**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/api/health

## Default Credentials 🔐

### Admin Access
- **URL**: http://localhost:3000/admin
- **Username**: admin
- **Password**: admin123

### Sample User
- **Email**: john@example.com
- **Password**: user123

## API Endpoints 📡

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/cancel` - Cancel order

### Users
- `GET /api/users/cart` - Get user cart
- `POST /api/users/cart` - Add item to cart
- `PUT /api/users/cart/:product_id` - Update cart item
- `DELETE /api/users/cart/:product_id` - Remove cart item
- `GET /api/users/addresses` - Get user addresses
- `POST /api/users/addresses` - Add new address

### Admin
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/inventory/report` - Inventory report
- `GET /api/admin/reports/sales` - Sales report

## Project Structure 📁

```
smartmart-supermarket/
├── database/
│   ├── connection.js      # Database connection utility
│   ├── init.js           # Database initialization
│   └── smartmart.db      # SQLite database file
├── middleware/
│   └── auth.js           # Authentication middleware
├── routes/
│   ├── auth.js           # Authentication routes
│   ├── products.js       # Product routes
│   ├── orders.js         # Order routes
│   ├── users.js          # User routes
│   └── admin.js          # Admin routes
├── public/               # Static files
│   ├── index.html        # Home page
│   ├── products.html     # Products page
│   ├── cart.html         # Shopping cart
│   ├── user.html         # User account
│   ├── admin.html        # Admin dashboard
│   ├── about.html        # About page
│   ├── contact.html      # Contact page
│   ├── style.css         # Styles
│   └── script.js         # Frontend JavaScript
├── server.js             # Main server file
├── package.json          # Dependencies
├── .env.example          # Environment variables template
└── README.md            # This file
```

## Database Schema 🗄️

### Tables
- **users**: User accounts and profiles
- **products**: Product catalog
- **orders**: Customer orders
- **order_items**: Order line items
- **user_addresses**: Delivery addresses
- **admin_users**: Admin accounts
- **cart_items**: Shopping cart persistence

## Security Features 🔒

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure authentication tokens
- **Rate Limiting**: Prevent API abuse
- **CORS Protection**: Cross-origin request security
- **Helmet**: Security headers
- **Input Validation**: Server-side validation
- **SQL Injection Prevention**: Parameterized queries

## Development 👨‍💻

### Available Scripts
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm run init-db    # Initialize database with sample data
```

### Adding New Features
1. Create new routes in the `routes/` directory
2. Add middleware if needed in `middleware/`
3. Update database schema in `database/init.js`
4. Add frontend functionality in `script.js`
5. Style with CSS in `style.css`

## Deployment 🚀

### Environment Variables
Set these in production:
- `NODE_ENV=production`
- `JWT_SECRET=your-production-secret`
- `PORT=3000`

### Database
- SQLite database file will be created automatically
- For production, consider PostgreSQL or MySQL

### Security Checklist
- [ ] Change default admin credentials
- [ ] Set strong JWT secret
- [ ] Configure CORS for your domain
- [ ] Set up HTTPS
- [ ] Configure rate limiting
- [ ] Set up monitoring and logging

## Contributing 🤝

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

See [GITHUB_SETUP.md](GITHUB_SETUP.md) for detailed Git instructions.

## Deployment 🚀

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions to:
- Heroku
- Vercel
- Railway
- Render
- DigitalOcean

## License 📄

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments 🙏

- Product images from [Unsplash](https://unsplash.com)
- Icons and emojis for visual elements
- Node.js and Express.js communities

## Support 💬

For support:
- 📧 Email: support@smartmart.com
- 🐛 Issues: [GitHub Issues](https://github.com/KaleabKassim/smartmart-supermarket/issues)
- 📖 Documentation: See README.md and DEPLOYMENT.md

## Roadmap 🗺️

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search and filters
- [ ] Promotional codes and discounts
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Real-time order tracking

---

**SmartMart Supermarket** - Fresh groceries delivered to your doorstep! 🛒✨

Made with ❤️ by [Kaleab Kassim](https://github.com/KaleabKassim)

⭐ Star this repository if you found it helpful!

**Repository:** https://github.com/KaleabKassim/smartmart-supermarket