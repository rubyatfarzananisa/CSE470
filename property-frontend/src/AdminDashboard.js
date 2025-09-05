import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
    const [properties, setProperties] = useState([]);

    useEffect(() => {
        // Fetch the pending properties when the component mounts
        axios.get('http://localhost:5000/api/admin/properties', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('adminToken')}`
            }
        })
        .then(response => setProperties(response.data))
        .catch(error => console.log(error));
    }, []);

    const handleApprove = (id) => {
        axios.patch(`http://localhost:5000/api/admin/approve-property/${id}`, {}, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('adminToken')}`
            }
        })
        .then(response => {
            alert('Property approved');
            setProperties(properties.filter(property => property._id !== id)); // Remove approved property
        })
        .catch(error => console.log(error));
    };

    const handleReject = (id) => {
        axios.patch(`http://localhost:5000/api/admin/reject-property/${id}`, {}, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('adminToken')}`
            }
        })
        .then(response => {
            alert('Property rejected');
            setProperties(properties.filter(property => property._id !== id)); // Remove rejected property
        })
        .catch(error => console.log(error));
    };

    return (
        <div>
            <h1>Admin Dashboard - Property Approval</h1>
            <table>
                <thead>
                    <tr>
                        <th>Property Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {properties.map(property => (
                        <tr key={property._id}>
                            <td>{property.name}</td>
                            <td>{property.description}</td>
                            <td>{property.price}</td>
                            <td>
                                <button onClick={() => handleApprove(property._id)}>Approve</button>
                                <button onClick={() => handleReject(property._id)}>Reject</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminDashboard;