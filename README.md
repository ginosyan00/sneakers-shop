# 🛒 Mini Shop - Sports Shoes E-commerce

A modern, minimalist e-commerce platform for sports shoes, inspired by Nike's design language. Built with React.js, Node.js, Express.js, and MongoDB.

## 🚀 Features

### Customer Features
- **Modern UI/UX**: Clean, Nike-inspired design with responsive layout
- **Product Catalog**: Browse and filter products by category, brand, price
- **Product Details**: Detailed product pages with image galleries
- **Shopping Cart**: Add/remove items, quantity management
- **Checkout Process**: Simple order form with customer information
- **Search**: Find products quickly with search functionality

### Admin Features
- **Admin Dashboard**: Manage products, orders, and settings
- **Product Management**: Add, edit, delete products with image uploads
- **Order Management**: View and update order status
- **Analytics**: Order statistics and revenue tracking
- **User Management**: Admin account management

## 🛠 Tech Stack

### Frontend
- **React.js 18** with TypeScript
- **React Router** for navigation
- **Context API** for state management
- **Axios** for API calls
- **CSS3** with custom Nike-inspired styles

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Multer** for file uploads
- **bcryptjs** for password hashing

### Security
- **Helmet.js** for security headers
- **Rate limiting** to prevent abuse
- **Input validation** and sanitization
- **CORS** configuration
- **JWT token** authentication

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd mini-shop
```

### 2. Install dependencies
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 3. Environment Setup
Create a `config.env` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/mini-shop

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d

# Admin credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
ADMIN_EMAIL=admin@minishop.com

# File upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### 4. Start the application
```bash
# Development mode (runs both frontend and backend)
npm run dev

# Or start separately:
# Backend only
npm run server

# Frontend only
npm run client
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Admin Panel**: http://localhost:3000/admin

## 👤 Default Admin Credentials

- **Username**: admin
- **Password**: admin123
- **Email**: admin@minishop.com

> ⚠️ **Important**: Change these credentials in production!

## 📁 Project Structure

```
mini-shop/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context
│   │   ├── services/      # API services
│   │   └── utils/         # Utility functions
│   └── public/            # Static assets
├── server/                # Express backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── controllers/      # Route controllers
│   └── middleware/       # Custom middleware
├── uploads/              # Uploaded images
├── public/               # Static files
└── config.env           # Environment variables
```

## 🔧 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/:id` - Get single order (admin)
- `PUT /api/orders/:id/status` - Update order status (admin)

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/profile` - Get admin profile
- `PUT /api/admin/profile` - Update admin profile

## 🎨 Design System

### Colors
- **Primary**: Black (#000000)
- **Secondary**: White (#FFFFFF)
- **Accent**: Red (#FF0000)
- **Text**: Dark Gray (#333333)
- **Background**: Light Gray (#F8F9FA)

### Typography
- **Font**: Arial, sans-serif
- **Headers**: Bold, 24px+
- **Body**: Regular, 16px
- **Captions**: 14px

### Components
- **Buttons**: 44px+ height, rounded corners
- **Cards**: 12px border radius
- **Spacing**: 16px, 24px, 32px grid system

## 🚀 Deployment

### Production Build
```bash
# Build frontend
cd client
npm run build
cd ..

# Start production server
npm start
```

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
PORT=5000
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Run build check
npm run build
```

## 📝 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Implement proper error handling
- Write clean, readable code

### Security Best Practices
- Validate all inputs
- Use HTTPS in production
- Implement rate limiting
- Sanitize user data
- Use environment variables for secrets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@minishop.com or create an issue in the repository.

## 🔄 Version History

- **v1.0.0** - Initial release with basic e-commerce functionality
- **v1.1.0** - Added admin panel and order management
- **v1.2.0** - Enhanced UI/UX with Nike-inspired design

---

**Built with ❤️ for the love of great design and functionality**
