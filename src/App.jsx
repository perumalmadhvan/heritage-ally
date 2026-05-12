import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Homepage from './pages/Homepage'
import AboutPage from './pages/AboutPage'
import ShopPage from './pages/ShopPage'
import FeaturePage from './pages/FeaturePage'
import FaqPage from './pages/FaqPage'
import ContactUsPage from './pages/ContactUsPage'
import ErrorPage from './pages/ErrorPage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndPolicy from './pages/TermsAndPolicy'
import TestimonialPage from './pages/TestimonialPage'
import AdminHomePage from './pages/Admin/AdminHomePage'
import AdminMaincategoryPage from './pages/Admin/Maincategory/AdminMaincategoryPage'
import AdminCreateMaincategoryPage from './pages/Admin/Maincategory/AdminCreateMaincategoryPage'
import AdminUpdateMaincategoryPage from './pages/Admin/Maincategory/AdminUpdateMaincategoryPage'


import AdminSubcategoryPage from './pages/Admin/Subcategory/AdminSubcategoryPage'
import AdminCreateSubcategoryPage from './pages/Admin/Subcategory/AdminCreateSubcategoryPage'
import AdminUpdateSubcategoryPage from './pages/Admin/Subcategory/AdminUpdateSubcategoryPage'


import AdminBrandPage from './pages/Admin/Brand/AdminBrandPage'
import AdminCreateBrandPage from './pages/Admin/Brand/AdminCreateBrandPage'
import AdminUpdateBrandPage from './pages/Admin/Brand/AdminUpdateBrandPage'


import AdminFeaturePage from './pages/Admin/Feature/AdminFeaturePage'
import AdminCreateFeaturePage from './pages/Admin/Feature/AdminCreateFeaturePage'
import AdminUpdateFeaturePage from './pages/Admin/Feature/AdminUpdateFeaturePage'

import AdminFaqPage from './pages/Admin/Faq/AdminFaqPage'
import AdminCreateFaqPage from './pages/Admin/Faq/AdminCreateFaqPage'
import AdminUpdateFaqPage from './pages/Admin/Faq/AdminUpdateFaqPage'


import AdminSettingPage from './pages/Admin/Setting/AdminSettingPage'

import AdminProductPage from './pages/Admin/Product/AdminProductPage'
import AdminCreateProductPage from './pages/Admin/Product/AdminCreateProductPage'
import AdminUpdateProductPage from './pages/Admin/Product/AdminUpdateProductPage'









export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='' element={<Homepage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/shop' element={<ShopPage />} />
          <Route path='/feature' element={<FeaturePage />} />
          <Route path='/faq' element={<FaqPage />} />
          <Route path='/testimonial' element={<TestimonialPage />} />
          <Route path='/contactus' element={<ContactUsPage />} />
          <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route path='/tc' element={<TermsAndPolicy />} />



          {/*admin routes*/}
          <Route path='/admin' element={<AdminHomePage />} />
          <Route path='/admin/maincategory' element={<AdminMaincategoryPage />} />
          <Route path='/admin/maincategory/create' element={<AdminCreateMaincategoryPage />} />
          <Route path='/admin/maincategory/update/:id' element={<AdminUpdateMaincategoryPage />} />


          <Route path='/admin/subcategory' element={<AdminSubcategoryPage />} />
          <Route path='/admin/subcategory/create' element={<AdminCreateSubcategoryPage />} />
          <Route path='/admin/subcategory/update/:id' element={<AdminUpdateSubcategoryPage />} />


          <Route path='/admin/brand' element={<AdminBrandPage />} />
          <Route path='/admin/brand/create' element={<AdminCreateBrandPage />} />
          <Route path='/admin/brand/update/:id' element={<AdminUpdateBrandPage />} />

          <Route path='/admin/feature' element={<AdminFeaturePage />} />
          <Route path='/admin/feature/create' element={<AdminCreateFeaturePage />} />
          <Route path='/admin/feature/update/:id' element={<AdminUpdateFeaturePage />} />

          <Route path='/admin/faq' element={<AdminFaqPage />} />
          <Route path='/admin/faq/create' element={<AdminCreateFaqPage />} />
          <Route path='/admin/faq/update/:id' element={<AdminUpdateFaqPage />} />


          <Route path='/admin/setting' element={<AdminSettingPage />} />

          <Route path='/admin/product' element={<AdminProductPage />} />
          <Route path='/admin/product/create' element={<AdminCreateProductPage />} />
          <Route path='/admin/product/update/:id' element={<AdminUpdateProductPage />} />




          <Route path='/*' element={<ErrorPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>

    </>
  )
}

