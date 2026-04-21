import React from 'react'
import Breadcrum from '../components/Breadcrum'
import Feature from '../components/Feature'
import Faq from '../components/Faq'

export default function FeaturePage() {
    return (
        <>
            <Breadcrum title="our feature" description="experience the best of heritage ally with premium quality products, reliable service, secure payments, and fast delivery-designed to provide you with a seamless and satisfying shopping experince every time" />
            <Feature />
            <Faq />

        </>
    )
}
