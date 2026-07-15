import React from 'react'
import AdminLayout from '../admin/AdminLayout'
import { Navigate, Route, Routes } from 'react-router-dom'
import AdminDashboard from '../admin/AdminDashboard'
import AdminProducts from '../admin/AdminProducts'
import AdminCreateProduct from '../admin/AdminCreateProduct'
import AdminProductCategories from '../admin/AdminProductCategories'
import AdminStocks from '../admin/AdminStocks'
import AdminOrders from '../admin/AdminOrders'
import AdminUser from '../admin/AdminUser'
import AdminReviews from '../admin/AdminReviews'
import AdminDatabaseSeeding from '../admin/AdminDatabaseSeeding'
import AdminContacts from '../admin/AdminContacts'
import AdminNotFoundPage from '../admin/AdminNotFoundPage'

const adminPlaceholder = (title) => (
  <div className="rounded-xl bg-white p-6 shadow-sm">
    <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
    <p className="mt-2 text-sm text-gray-500">This admin page is ready for the next implementation step.</p>
  </div>
)

const AdminRoutes = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="grow">
        <Routes>
          <Route path="/" element={<AdminLayout />}>
            <Route path="*" element={<AdminNotFoundPage/>} />
            <Route path="dashboard" element={<AdminDashboard/>} />
            <Route path="products" element={<AdminProducts/>} />
            <Route path="create-product" element={<AdminCreateProduct/>} />
            <Route path="categories" element={<AdminProductCategories/>}/>
            <Route path="inventory" element={<AdminStocks/>}/>
            <Route path="orders" element={<AdminOrders/>}/>
            <Route path="users" element={<AdminUser/>} />
            <Route path="reviews" element={<AdminReviews/>} />
            <Route path="seed-products" element={<AdminDatabaseSeeding/>} />
            <Route path="contacts" element={<AdminContacts/>} />
          </Route>
        </Routes>
      </main>
    </div>
  )
}

export default AdminRoutes
