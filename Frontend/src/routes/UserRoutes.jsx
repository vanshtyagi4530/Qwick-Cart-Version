import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Shop from '../pages/Shop'
import ProductDescription from '../pages/ProductDescription'
import ProductReviews from '../pages/ProductReviews'
import NotFound from '../pages/NotFound'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import About from '../pages/About'
import Contact from '../pages/Contact'
import FAQ from '../pages/FAQ'

const UserRoutes = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="grow">
                <Routes>
                    <Route path="*" element={<NotFound/>}/>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login/>} />
                    <Route path="/register" element={<Register/>} />
                    <Route path="/shop" element={<Shop/>} />
                    <Route path="/product/:id" element={<ProductDescription/>}/>
                    <Route path="/product/:id/reviews" element={<ProductReviews />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/faq" element={<FAQ />} />
                </Routes>

            </main>

            <Footer />
        </div>
    )
}

export default UserRoutes