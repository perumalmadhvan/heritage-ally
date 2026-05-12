import React, { useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux';

import { Bounce, ToastContainer, toast } from 'react-toastify';


import AdminSidebar from '../../../components/Admin/AdminSidebar'

import { getSetting, createSetting, updateSetting } from "../../../Redux/ActionCreators/SettingActionCreators"




export default function AdminSettingPage() {
    let [data, setData] = useState({
        siteName: "",
        map1: "",
        map2: "",
        address: "",
        email: "",
        phone: "",
        whatsapp: "",
        facebook: "",
        twitter: "",
        linkedin: "",
        youtube: "",
        instagram: "",
        privacyPolicy: "",
        termsandCondition: "",
    })
    let SettingStateData = useSelector(state => state.SettingStateData)
    let dispatch = useDispatch()

    function getInputData(e) {
        let { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    function postData(e) {
        e.preventDefault()
        if (SettingStateData.length)
            dispatch(updateSetting({ ...data }))
        else
            dispatch(createSetting({ ...data }))

        toast("setting data has been updated!!!");


    }


    useEffect(() => {
        (() => {
            dispatch(getSetting())
            if (SettingStateData.length) {
                setData({ ...data, ...SettingStateData[0] })
            }
        })()
    }, [SettingStateData.length])
    return (
        <>

            <div className="container my-3 admin">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bg-primary text-center p-2 text-light'>Setting</h5>
                        <form onSubmit={postData}>
                            <div className="row">
                                <div className="col-lg-6 mb-3">
                                    <label>siteName</label>
                                    <input type="text" name="siteName" value={data.siteName} onChange={getInputData} className='form-control border border-primary' placeholder='site Name' />

                                </div>

                                <div className="col-lg-6 mb-3">
                                    <label>email</label>
                                    <input type="email" name="email" value={data.email} onChange={getInputData} className='form-control border border-primary' placeholder='email address' />

                                </div>

                                <div className="col-lg-6 mb-3">
                                    <label>phone number</label>
                                    <input type="text" name="phone" value={data.phone} onChange={getInputData} className='form-control border border-primary' placeholder='phone number' />

                                </div>
                                <div className="col-lg-6 mb-3">
                                    <label>whatsapp</label>
                                    <input type="text" name="whatsapp" value={data.whatsaap} onChange={getInputData} className='form-control border border-primary' placeholder='whatsapp' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>address</label>
                                    <textarea name="address" rows={2} value={data.address} onChange={getInputData} className='form-control border border-primary' placeholder='address' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>Map1</label>
                                    <input type='url' name="map1" value={data.map1} onChange={getInputData} className='form-control border border-primary' placeholder='Map1' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>Map2</label>
                                    <input type='url' name="map2" value={data.map2} onChange={getInputData} className='form-control border border-primary' placeholder='Map2' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>facebbok profile page URL</label>
                                    <input type='url' name="facebook" value={data.facebook} onChange={getInputData} className='form-control border border-primary' placeholder='facebook profile page url' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>youtube profile page URL</label>
                                    <input type='url' name="youtube" value={data.youtube} onChange={getInputData} className='form-control border border-primary' placeholder='youtube profile page url' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>linkedin profile page URL</label>
                                    <input type='url' name="linkedin" value={data.linkedin} onChange={getInputData} className='form-control border border-primary' placeholder='linkedin profile page url' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>twitter profile page URL</label>
                                    <input type='url' name="twitter" value={data.twitter} onChange={getInputData} className='form-control border border-primary' placeholder='twitter profile page url' />

                                </div>
                                <div className="col-12 mb-3">
                                    <label>instagram profile page URL</label>
                                    <input type='url' name="instagram" value={data.instagram} onChange={getInputData} className='form-control border border-primary' placeholder='instagram profile page url' />

                                </div>
                                <div className="col-12">
                                    <button className='btn btn-primary w-100'>submit</button>
                                </div>
                            </div>

                        </form>

                    </div>
                </div>

            </div>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={true}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
        </>
    )
}
