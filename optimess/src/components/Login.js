import React from "react";

function Login({ setPage }) {

    return (
        <div className="login-container">

            <div className="login-card">
                <h1>OptiMess</h1>
                <p>Smart Mess Management</p>

                <input placeholder="Student ID" /><br /><br />
                <input placeholder="Password" type="password" /><br /><br />

                <button onClick={() => setPage("menu")}>
                    Login
                </button>

            </div>
        </div>
    );

}

export default Login;