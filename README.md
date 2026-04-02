# 🛒 GreenCart – Grocery Delivery Website

GreenCart is a **full-stack grocery delivery web application** that allows users to browse products, add items to their cart, place orders, and make secure payments online.  
The platform also provides an **admin panel** to manage products, orders, and users.

This project is built using the **MERN stack (MongoDB, Express.js, React.js, Node.js)** and integrates **Stripe for online payments**.

---

## 🌐 Live Deployment

<a href="https://greencart-topaz-kappa.vercel.app/" target="_blank">Frontend </a>  
<a href="https://greencart-backend-tawny.vercel.app/" target="_blank">Backend </a>

## 📂 GitHub Repository

<a href="https://github.com/Kamini8707/greencart" target="_blank">View Source Code</a>


## 🎥 Project Demo
<a href="https://youtu.be/-JjqpsgE1_w" target="_blank">▶ Watch Demo Video</a>


## 📸 Screenshots

### 🏠 Home Page
![Home](screenshots/Home.png)

### 🛍 Products Page
![Products](screenshots/Products.png)

### 🛒 Cart Page
![Cart](screenshots/cart.png)

### 💳 Online Payment
![Payment](screenshots/Online%20Payment.png)

### 🛠 Seller Dashboard
![Seller Dashboard](screenshots/Seller%20Dashboard.png)


## 🚀 Features

### 👤 User Features
- User authentication (Signup / Login)
- Browse grocery products
- Search and filter products
- Add products to cart
- Update cart quantity
- Secure checkout
- Online payment using **Stripe**
- View order history

### 🛠 Admin Features
- Add new grocery products
- Update product details
- Delete products
- View all orders
- Manage product inventory

---

## 🧰 Tech Stack

### Frontend
- React.js  
- Axios  
- React Router  
- CSS / Tailwind / Bootstrap  

### Backend
- Node.js  
- Express.js  

### Database
- MongoDB  
- Mongoose  

### Payment Integration
- Stripe API  

### Other Tools
- Git & GitHub  
- Postman  
- VS Code  

---

## 📂 Project Structure

```
GreenCart
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   └── App.js
│
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/greencart.git
cd greencart
```

---

### 2️⃣ Install dependencies

#### Install server dependencies

```bash
cd server
npm install
```

#### Install client dependencies

```bash
cd client
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a **.env** file inside the **server folder**.

Example:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

---

### 4️⃣ Run the application

#### Start backend server

```bash
cd server
node server.js
```

#### Start frontend

```bash
cd client
npm run dev
```

---

## 💳 Stripe Payment Integration

GreenCart uses **Stripe API** for secure payments.

Steps:
1. Create a Stripe account.
2. Get your **Secret Key** and **Publishable Key**.
3. Add the keys in your `.env` file.
4. Use Stripe Checkout during order placement.



## 📈 Future Improvements

- Product recommendation system
- Order tracking
- Mobile responsive improvements
- Multiple payment methods
- Email notifications

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push and create Pull Request

```bash
git push origin feature-name
```

---

## 📄 License

This project is licensed under the **MIT License**.

---

⭐ If you like this project, please give it a **star on GitHub**!
