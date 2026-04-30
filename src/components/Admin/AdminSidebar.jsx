import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminSidebar() {
    return (
        <div className="list-group">
            <Link to="/admin" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-house-check'></i><span className='float-end'>Home</span></Link>
            <Link to="/admin/maincategory" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-bookmark-plus'></i><span className='float-end'>maincategory</span></Link>
            <Link to="/admin/subcategory" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-bookmark-plus'></i><span className='float-end'>subcategory</span></Link>
            <Link to="/admin/brand" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-shield-check'></i><span className='float-end'>brand</span></Link>
            <Link to="/admin/product" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-tags-fill'></i><span className='float-end'>product</span></Link>
            <Link to="/admin/feature" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-list-ol'></i><span className='float-end'>feature</span></Link>
            <Link to="/admin/faq" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-question-circle'></i><span className='float-end'>faq</span></Link>

            <Link to="/admin/setting" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-gear'></i><span className='float-end'>setting</span></Link>

            <Link to="/admin/newsletter" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-envelope'></i><span className='float-end'>newsletter</span></Link>
            <Link to="/admin/checkout" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-bag-check'></i><span className='float-end'>checkout</span></Link>
            <Link to="/admin/contactus" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-telephone'></i><span className='float-end'>contactus</span></Link>

            <Link to="/admin/user" className="list-group-item list-group-item-action active mb-1" aria-current="true"><i className='bi bi-people'></i><span className='float-end'>user</span></Link>




        </div>
    )
}
