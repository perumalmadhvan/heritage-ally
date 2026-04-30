import React from 'react'
import AdminSidebar from '../../components/Admin/AdminSidebar'


export default function AdminHomePage() {
    return (
        <>
            <div className="container my-3 admin">
                <div className="row">
                    <div className="col-md-3">
                        <AdminSidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='bg-primary text-center p-2 text-light'>your profile</h5>
                        <table className='table table-bordered'>
                            <tbody>
                                <tr>
                                    <th>name</th>
                                    <td>nitin chouhan</td>
                                </tr>
                                <tr>
                                    <th>username</th>
                                    <td>nitin</td>
                                </tr>
                                <tr>
                                    <th>email</th>
                                    <td>vishank@gmail.com</td>
                                </tr>
                                <tr>
                                    <th>phone</th>
                                    <td>8595581462</td>
                                </tr>
                                <tr>
                                    <th>role</th>
                                    <td>super admin</td>
                                </tr>
                            </tbody>
                        </table>

                    </div>
                </div>

            </div>
        </>
    )
}
