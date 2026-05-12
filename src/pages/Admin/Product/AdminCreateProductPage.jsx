import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

import AdminSidebar from '../../../components/Admin/AdminSidebar'

import TextValidators from '../../../FormValidators/TextValidators'
import ImageValidators from '../../../FormValidators/ImageValidators'

import { getProduct, createProduct } from "../../../Redux/ActionCreators/ProductActionCreators"



export default function AdminCreateProductPage() {

    let [data, setData] = useState({
        name: '',
        maincategory: '',
        subcategory: '',
        brand: '',
        basePrice: '',
        discount: '',
        finalPrice: '',
        color: [],
        size: [],
        pic: [],
        stockQuantity: '',
        stock: true,
        status: true
    })
    let [errorMessage, setErrorMessage] = useState({
        name: "Name Field is Mendatory",
        pic: "Pic Field is Mendatory"
    })
    let [show, setShow] = useState(false)

    let ProductStateData = useSelector(state => state.ProductStateData)
    let dispatch = useDispatch()

    let navigate = useNavigate()


    function getInputData(e) {
        let name = e.target.name
        let value = name === "pic" ? "product/" + e.target.files[0].name : e.target.value

        setData({ ...data, [name]: name === "status" ? (value === "1" ? true : false) : value })
        setErrorMessage({ ...errorMessage, [name]: name === "pic" ? ImageValidators(e) : TextValidators(e) })

    }
    function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error)
            setShow(true)
        else {
            let item = ProductStateData.find(x => x.name?.toLocaleLowerCase() === data.name?.toLocaleLowerCase())
            if (item) {
                setShow(true)
                setErrorMessage({ ...errorMessage, 'name': "product with this name is already exist" })
                return
            }
            dispatch(createProduct({ ...data }))

            navigate("/admin/product")

        }

    }

    useEffect(() => {
        (() => dispatch(getProduct()))()
    }, [ProductStateData.length])
    return (
        <>
            <div className="container my-3 admin">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bg-primary text-center p-2 text-light'> create Product<Link to="admin/product"><i className='bi bi-arrow-left text-light float-end'></i></Link></h5>
                        <form onSubmit={postData}>
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <label>Name<span className='text-danger'>*</span></label>
                                    <input type="text" name="name" onChange={getInputData} placeholder='product Name' className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.name ? <p className='text-dander'>{errorMessage.name}</p> : null}

                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>pic<span className='text-danger'>*</span></label>
                                    <input type="file" name="pic" onChange={getInputData} className={`form-control ${show && errorMessage.pic ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.name ? <p className='text-dander'>{errorMessage.pic}</p> : null}

                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>status<span className='text-danger'>*</span></label>
                                    <select name="status" onChange={getInputData} className='form-select border-primary'>
                                        <option value="1">Active</option>
                                        <option value="0">Inactive</option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <button type="submit" className='btn btn-primary w-100'>create</button>

                                </div>
                            </div>

                        </form>
                    </div>
                </div>

            </div>
        </>
    )
}

