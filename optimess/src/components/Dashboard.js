import React from "react";

function Dashboard({ setPage, confirmed, skipped }) {

    const walkins = 10;
    const recommended = confirmed + walkins;

    return (

        <div className="container">

            <div className="card">

                <h2>Kitchen Dashboard</h2>

                <div className="dashboard-box">
                    Confirmed Meals: {confirmed}
                </div>

                <div className="dashboard-box">
                    Skipped Meals: {skipped}
                </div>

                <div className="dashboard-box">
                    Unresponsive: 30
                </div>

                <h3>Recommended Cooking</h3>

                <h2>{recommended} Plates</h2>

                <hr />

                <h3>Navigation</h3>

                <button onClick={() => setPage("menu")}>
                    Back to Menu
                </button>

                <button onClick={() => setPage("surplus")}>
                    View Surplus
                </button>

            </div>

        </div>

    );

}

export default Dashboard;