# 🐾 FirstPaw - AI-Powered Pet Adoption Platform

A full-stack pet adoption application that uses AI-powered matching to connect potential pet owners with their perfect companions based on lifestyle, living space, and local climate conditions.

## ✨ Features

### User Features
- 🤖 **AI-Powered Matching**: Smart algorithm matches users with compatible pets
- 🌤️ **Weather Integration**: Considers local climate for pet recommendations
- 📋 **Interactive Quiz**: 3-step questionnaire to understand user preferences
- 🏠 **Lifestyle Analysis**: Matches based on home size, activity level, and available time
- 🐕 **Pet Profiles**: Detailed information about each pet including energy level, space requirements, and maintenance needs

### Admin Features
- 🔐 **Secure Admin Dashboard**: Role-based access control
- 🐾 **Pet Management**: Full CRUD operations for pet listings
- 🏪 **Store Management**: Manage pet store locations and information
- 🔗 **Pet-Store Mapping**: Associate pets with specific stores
- 📊 **Data Tables**: Easy-to-use interface for managing all data

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **CSS3** - Styling with gradients and animations

### Backend
- **NestJS** - Node.js framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Passport** - Auth middleware
- **bcrypt** - Password hashing

## 📦 Project Structure

```
.
├── first-paw/          # React frontend
│   ├── src/
│   │   ├── components/ # Reusable components
│   │   ├── pages/      # Page components
│   │   └── App.css     # Global styles
│   └── package.json
│
├── test/               # NestJS backend
│   ├── src/
│   │   ├── auth/       # Authentication module
│   │   ├── pets/       # Pets & stores module
│   │   ├── users/      # Users module
│   │   └── weather/    # Weather service
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd Test
```

2. **Install Backend Dependencies**
```bash
cd test
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../first-paw
npm install
```

4. **Set up Environment Variables**

Create `.env` file in the `test` directory:
```env
DATABASE_URL=mongodb://localhost:27017/pet_app
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

Create `.env` file in the `first-paw` directory:
```env
REACT_APP_API_URL=http://localhost:3000
```

5. **Start MongoDB**
```bash
mongod
```

6. **Start Backend Server**
```bash
cd test
npm run start:dev
```

7. **Start Frontend**
```bash
cd first-paw
npm start
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3000

## 👤 User Guide

### For Regular Users

1. **Register/Login**: Create an account or log in
2. **Take the Quiz**: Answer questions about your lifestyle
3. **View Matches**: See pets that match your criteria
4. **Learn More**: Click on pets to see detailed information

### For Admins

1. **Make a User Admin**: Update the database
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { isAdmin: true } }
)
```

2. **Access Admin Dashboard**: 
   - Log in with admin account
   - Click "🔐 Admin" in navigation
   - Or navigate to `/admin`

3. **Manage Pets**:
   - Add new pets with all details
   - Edit existing pet information
   - Delete pets
   - Assign pets to stores

4. **Manage Stores**:
   - Add pet store locations
   - Update store information
   - Delete stores

## 🔑 API Endpoints

### Authentication
```
POST   /auth/register        - Register new user
POST   /auth/login           - Login user
GET    /auth/status          - Get auth status
GET    /auth/check-admin     - Check admin status
```

### Pets (Protected)
```
POST   /pets/recommendation  - Get pet recommendations
GET    /pets/weather         - Get weather data
```

### Admin Only
```
POST   /pets/create          - Create new pet
GET    /pets/all             - Get all pets
PUT    /pets/:id             - Update pet
DELETE /pets/:id             - Delete pet
POST   /pets/stores          - Create store
GET    /pets/stores          - Get all stores
PUT    /pets/stores/:id      - Update store
DELETE /pets/stores/:id      - Delete store
```

## 🎨 Features in Detail

### Weather Integration
- Fetches real-time weather data for user's location
- Filters pets based on climate compatibility
- Considers temperature tolerance and humidity
- Mock data for 30+ Indian cities

### Smart Matching Algorithm
- Analyzes home size requirements
- Matches energy levels
- Considers maintenance time available
- Weather-based filtering
- Broadens search if no exact matches

### Admin Dashboard
- Secure role-based access
- Intuitive tabbed interface
- Real-time data updates
- Form validation
- Responsive design

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Admin guard for protected routes
- Input validation with DTOs
- CORS configuration
- Environment variable protection

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1400px+)
- Tablet (768px - 1400px)
- Mobile (< 768px)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Weather data integration
- Pet images from Unsplash
- UI inspiration from modern design trends

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

## 🗺️ Roadmap

- [ ] Add real-time chat with pet stores
- [ ] Implement favorites/wishlist
- [ ] Add adoption application tracking
- [ ] Email notifications
- [ ] Advanced search filters
- [ ] Pet care tips and resources
- [ ] Integration with more weather APIs
- [ ] Mobile app version

---

Made with ❤️ for pet lovers everywhere
