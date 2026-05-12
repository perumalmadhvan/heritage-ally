import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'



import AdminSidebar from '../../../components/Admin/AdminSidebar'

import TextValidators from '../../../FormValidators/TextValidators'


import { getFaq, updateFaq } from '../../../Redux/ActionCreators/FaqActionCreators'

export default function AdminUpdateFaqPage() {
    let { id } = useParams()

    let [data, setData] = useState({
        question: '',
        answer: '',
        status: true
    })
    let [errorMessage, setErrorMessage] = useState({
        question: "",
        answer: "",
    })
    let [show, setShow] = useState(false)

    let FaqStateData = useSelector(state => state.FaqStateData)
    let dispatch = useDispatch()

    let navigate = useNavigate()


    function getInputData(e) {
        let { name, value } = e.target

        setData({ ...data, [name]: name === "status" ? (value === "1" ? true : false) : value })
        setErrorMessage({ ...errorMessage, [name]: TextValidators(e) })

    }
    async function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error)
            setShow(true)
        else {
            let item = FaqStateData.find(x => x.id !== id && x.question?.toLocaleLowerCase() === data.question?.toLocaleLowerCase())
            if (item) {
                setShow(true)
                setErrorMessage({ ...errorMessage, 'question': "faq record with this question is already exist" })
                return
            }
            dispatch(updateFaq({ ...data }))
            navigate("/admin/faq")
        }

    }

    useEffect(() => {
        (() => {
            dispatch(getFaq())
            if (FaqStateData.length) {
                let item = FaqStateData.find(x => x.id == id)
                if (item)
                    setData({ ...data, ...item })
                else
                    navigate("/admin/faq")
            }
        })()
    }, [FaqStateData.length])
    return (
        <>
            <div className="container my-3 admin">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bg-primary text-center p-2 text-light'> update Faq<Link to="admin/faq"><i className='bi bi-arrow-left text-light float-end'></i></Link></h5>
                        <form onSubmit={postData}>
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <label>question<span className='text-danger'>*</span></label>
                                    <input type="text" name="question" value={data.question} onChange={getInputData} placeholder='faq question' className={`form-control ${show && errorMessage.question ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.question ? <p className='text-dander'>{errorMessage.question}</p> : null}
                                </div>
                                <div className="col-12 mb-3">
                                    <label>answer<span className='text-danger'>*</span></label>
                                    <textarea name="answer" row={3} value={data.answer} onChange={getInputData} placeholder='answer' className={`form-control ${show && errorMessage.answer ? 'border-danger' : 'border-primary'}`} ></textarea>
                                    {show && errorMessage.answer ? <p className='text-dander'>{errorMessage.answer}</p> : null}

                                </div>

                                <div className="col-md-6 mb-3">
                                    <label>status<span className='text-danger'>*</span></label>
                                    <select name="status" value={data.status ? "1" : "0"} onChange={getInputData} className='form-select border-primary'>
                                        <option value="1">Active</option>
                                        <option value="0">Inactive</option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <button type="submit" className='btn btn-primary w-100'>update</button>

                                </div>
                            </div>

                        </form>
                    </div>
                </div>

            </div>
        </>
    )
}

