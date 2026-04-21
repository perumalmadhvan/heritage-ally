import React from 'react'
import About from '../components/About'
import Feature from '../components/Feature'
import CustomerSupport from '../components/CustomerSupport'
import Products from '../components/Products'
import Testimonial from '../components/Testimonial'
import { Link } from 'react-router-dom'

export default function Homepage() {
    return (
        <>
            <section id="hero" className="hero section">

                <div className="container" data-aos="fade-up" data-aos-delay="100">

                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="hero-content">

                                <h1 data-aos="fade-right" data-aos-delay="300">
                                    <span className='highlight'>  Timeless heritage</span>  modern style - discover quality you can trust at heritage ally

                                </h1>

                                <p className="hero-description" data-aos="fade-right" data-aos-delay="400">
                                    explore heritage allys curated collection of timeless products blending tradition with modern style. enjoy premium quality.exclusive designs and a seamless shopping experience.
                                </p>

                                <div className="hero-stats mb-4" data-aos="fade-right" data-aos-delay="500">
                                    <div className="stat-item">
                                        <h3><span data-purecounter-start="0" data-purecounter-end="15" data-purecounter-duration="2"
                                            className="purecounter"></span><i className='bi bi-headphones'></i></h3>
                                        <p>24/7 customer support</p>
                                    </div>
                                    <div className="stat-item">
                                        <h3><span data-purecounter-start="0" data-purecounter-end="15" data-purecounter-duration="2"
                                            className="purecounter"></span><i className='bi bi-truck'></i></h3>
                                        <p>fast delivery</p>
                                    </div>

                                </div>

                                <div className="hero-actions" data-aos="fade-right" data-aos-delay="600">
                                    <Link to="/shop" className="btn btn-primary btn-sm">shop now</Link>
                                    <Link to="/feature" className="btn btn-primary btn-sm">features</Link>
                                    <Link to="/contactus" className="btn btn-primary btn-sm">have any query</Link>
                                </div>


                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="hero-visual" data-aos="fade-left" data-aos-delay="400">
                                <div className="main-image">
                                    <img src="assets/images/banner5.jpg" alt="Modern Healthcare Facility" className="img-fluid " />
                                    <div className="floating-card appointment-card">
                                        <div className="card-icon">
                                            <i className="bi bi-bag-heart-fill"></i>
                                        </div>
                                        <div className="card-content">
                                            <h6>sales is live</h6>
                                            <p>grab upto 90% discount</p>
                                            <small>on latest products</small>
                                        </div>
                                    </div>
                                    <div className="floating-card rating-card">
                                        <div className="card-content">
                                            <div className="rating-stars">
                                                <i className="bi bi-star-fill"></i>
                                                <i className="bi bi-star-fill"></i>
                                                <i className="bi bi-star-fill"></i>
                                                <i className="bi bi-star-fill"></i>
                                                <i className="bi bi-star-fill"></i>
                                            </div>
                                            <h6>4.9/5</h6>
                                            <small>1,234 Reviews</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="background-elements">
                                    <div className="element element-1"></div>
                                    <div className="element element-2"></div>
                                    <div className="element element-3"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </section >
            <About />
            <Feature />
            <CustomerSupport />
            <Products />
            <Testimonial />

        </>
    )
}
