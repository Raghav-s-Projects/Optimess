import React from "react";

function Surplus({ setPage }) {

    return (

        <div className="container">

            <div className="card">

                <h2>Surplus Food Status</h2>

                <div className="dashboard-box">
                    Available Surplus: 18 Meals
                </div>

                <div className="dashboard-box">
                    NGO Partner: Helping Hands
                </div>

                <div className="dashboard-box">
                    Pickup Time: 8:30 PM
                </div>

                <h3>Food Saved From Waste 🎉</h3>

                <hr />

                <h3>Navigation</h3>

                <button onClick={() => setPage("dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => setPage("menu")}>
                    Menu
                </button>

            </div>

        </div>

    );

}

export default Surplus;