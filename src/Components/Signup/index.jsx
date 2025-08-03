import React from 'react';
import { Link } from 'react-router-dom';
import '../Login/Login.css'

const Signup = () => {
    return (
        <div className="auth-container">
            <form className="auth-box">
                <h2>Signup</h2>
                <input type="text" placeholder="Name" required />
                <input type="email" placeholder="Email" required />
                <input type="password" placeholder="Password" required />
                <Link to="/dashboard" className="auth-button">Sign Up</Link>
                <p>Already have an account?<Link to="/"> Login</Link></p>
            </form>
        </div>
    );
};

export default Signup;

