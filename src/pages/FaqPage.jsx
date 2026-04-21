import React from 'react'
import Breadcrum from '../components/Breadcrum'
import Faq from '../components/Faq'

export default function FaqPage() {
    return (
        <>
            <Breadcrum title="Frequently Asked Questions" description={"find answer to common question about orders,shipping,returns,and payments at heritage ally our FAQ section is here to help you enjoy a smooth and hassle-free shopping experience"} />
            <Faq />
        </>
    )
}
