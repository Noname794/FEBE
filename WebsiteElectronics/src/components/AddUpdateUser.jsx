import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AddNewUser, GetUserById, UpdateUser } from '../services/ConnectToApi';

const AddUpdateUser = () => {

    const {id} = useParams();

    const [firstName, set_firstName] = useState("");
    const [lastName, set_lastName] = useState("");
    const [email, set_email] = useState("");
    const [phoneNumber, set_phoneNumber] = useState("");
    const [address, set_address] = useState("");
    const [city, set_city] = useState("");
    const [state, set_state] = useState("");
    const [zipCore, set_zipCore] = useState("");
    const [country, set_country] = useState("");
    const [password, set_password] = useState("");

    const [error, setError] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        address: "",
        city: "",
        state: "",
        zipCore: "",
        country: "",
        password: ""
    });

    const navigate = useNavigate();

    useEffect(() => {
        if(id){
            GetUserById(id).then((res) => {
                const user = res.data;
                set_firstName(user.firstName);
                set_lastName(user.lastName);
                set_email(user.email);
                set_phoneNumber(user.phoneNumber);
                set_address(user.address);
                set_city(user.city);
                set_state(user.state);
                set_zipCore(user.zipCore);
                set_country(user.country);
                set_password(user.password);
            }).catch((err) => {
                console.error("Error fetching user data:", err);
                alert("Không thể sửa thông tin người dùng");
            });
        }
    }, [id]);

    function titlePage() {
        if (id) { 
            return <h2 className='text-center'>Update User</h2>
        }else {
            return <h2 className='text-center'>Add User</h2>
        }
    }

    function validateForm() {
        let isValid = true;
        const newError = {
            firstName: "",
            lastName: "",
            email: "",
            phoneNumber: "",
            address: "",
            city: "",
            state: "",
            zipCore: "",
            country: "",
            password: ""
        };

        if (!firstName) {
            newError.firstName = "First name is required";
            isValid = false;
        }
        if (!lastName) {
            newError.lastName = "Last name is required";
            isValid = false;
        }
        if (!email) {
            newError.email = "Email is required";
            isValid = false;
        }
        if (!phoneNumber) {
            newError.phoneNumber = "Phone number is required";
            isValid = false;
        }
        if (!address) {
            newError.address = "Address is required";
            isValid = false;
        }
        if (!city) {
            newError.city = "City is required";
            isValid = false;
        }
        if (!state) {
            newError.state = "State is required";
            isValid = false;
        }
        if (!zipCore) {
            newError.zipCore = "Zip code is required";
            isValid = false;
        }
        if (!country) {
            newError.country = "Country is required";
            isValid = false;
        }
        if (!password) {
            newError.password = "Password is required";
            isValid = false;
        }

        setError(newError);
        return isValid;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (validateForm()) {
            const user = {
                firstName,
                lastName,
                email,
                phoneNumber,
                address,
                city,
                state,
                zipCore,
                country,
                password
            };

            if (id) {
                // Update user logic here
                UpdateUser(id, user).then(() => {
                    alert("Cập nhật người dùng thành công");
                    navigate("/");
                }).catch((err) => {
                    console.error("Error updating user:", err);
                    alert("Không thể cập nhật người dùng");
                });
            } else {
                // Add user logic here
                AddNewUser(user).then(() => {
                    alert("Thêm người dùng thành công");
                    navigate("/");
                }).catch((err) => {
                    console.error("Error adding user:", err);
                    alert("Không thể thêm người dùng");
                });
            }
        }
    }

  return (
    <div className='container'>
        <br />
        <br />
        <h1 className='text-center'>Manager Users</h1>
        <div className="row">
            <div className='card col-md-6 offset-md-3'>
                {titlePage()}
                <div className='card-body'>
                    <form action="">
                        <div className='form-group mb-2'>
                            <label htmlFor="firstName" className='form-label'>First Name</label>
                            <input 
                            type="text"
                            placeholder='Enter first name'
                            name='firstName'
                            className= {`form-control ${error.firstName ? 'is-invalid' : ''}`} 
                            value={firstName} 
                            onChange={(e) => set_firstName(e.target.value)} 
                            />
                            {error.firstName && <span className='text-danger'>{error.firstName}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="lastName" className='form-label'>Last Name</label>
                            <input 
                            type="text"
                            placeholder='Enter last name'
                            name='lastName'
                            className= {`form-control ${error.lastName ? 'is-invalid' : ''}`} 
                            value={lastName} 
                            onChange={(e) => set_lastName(e.target.value)} 
                            />
                            {error.lastName && <span className='text-danger'>{error.lastName}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="email" className='form-label'>Email</label>
                            <input 
                            type="email"
                            placeholder='Enter email'
                            name='email'
                            className= {`form-control ${error.email ? 'is-invalid' : ''}`} 
                            value={email} 
                            onChange={(e) => set_email(e.target.value)} 
                            />
                            {error.email && <span className='text-danger'>{error.email}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="phoneNumber" className='form-label'>Phone Number</label>
                            <input 
                            type="text"
                            placeholder='Enter phone number'
                            name='phoneNumber'
                            className= {`form-control ${error.phoneNumber ? 'is-invalid' : ''}`} 
                            value={phoneNumber} 
                            onChange={(e) => set_phoneNumber(e.target.value)} 
                            />
                            {error.phoneNumber && <span className='text-danger'>{error.phoneNumber}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="address" className='form-label'>Address</label>
                            <input 
                            type="text"
                            placeholder='Enter address'
                            name='address'
                            className= {`form-control ${error.address ? 'is-invalid' : ''}`} 
                            value={address} 
                            onChange={(e) => set_address(e.target.value)} 
                            />
                            {error.address && <span className='text-danger'>{error.address}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="city" className='form-label'>City</label>
                            <input 
                            type="text"
                            placeholder='Enter city'
                            name='city'
                            className= {`form-control ${error.city ? 'is-invalid' : ''}`} 
                            value={city} 
                            onChange={(e) => set_city(e.target.value)} 
                            />
                            {error.city && <span className='text-danger'>{error.city}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="state" className='form-label'>State</label>
                            <input 
                            type="text"
                            placeholder='Enter state'
                            name='state'
                            className= {`form-control ${error.state ? 'is-invalid' : ''}`} 
                            value={state} 
                            onChange={(e) => set_state(e.target.value)} 
                            />
                            {error.state && <span className='text-danger'>{error.state}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="zipCore" className='form-label'>Zip Code</label>
                            <input 
                            type="text"
                            placeholder='Enter zip code'
                            name='zipCore'
                            className= {`form-control ${error.zipCore ? 'is-invalid' : ''}`} 
                            value={zipCore} 
                            onChange={(e) => set_zipCore(e.target.value)} 
                            />
                            {error.zipCore && <span className='text-danger'>{error.zipCore}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="country" className='form-label'>Country</label>
                            <input 
                            type="text"
                            placeholder='Enter country'
                            name='country'
                            className= {`form-control ${error.country ? 'is-invalid' : ''}`} 
                            value={country} 
                            onChange={(e) => set_country(e.target.value)} 
                            />
                            {error.country && <span className='text-danger'>{error.country}</span>}
                        </div>
                        <div className='form-group mb-2'>
                            <label htmlFor="password" className='form-label'>Password</label>
                            <input 
                            type="password"
                            placeholder='Enter password'
                            name='password'
                            className= {`form-control ${error.password ? 'is-invalid' : ''}`} 
                            value={password} 
                            onChange={(e) => set_password(e.target.value)} 
                            />
                            {error.password && <span className='text-danger'>{error.password}</span>}
                        </div>
                        <button className='btn btn-success' onClick={handleSubmit}>
                            {id ? "Update User" : "Add User"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AddUpdateUser