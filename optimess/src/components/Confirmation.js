import React from "react"

function Confirmation({ setPage, credits }) {

    return (

        <div className="container">

            <div className="card">

                <h2>Meal Response Recorded</h2>

                <p>Thank you for updating your preference</p>

                <h3>Green Credits 🌱</h3>

                <p>{credits}</p>

                <button onClick={() => setPage("dashboard")}>
                    View Kitchen Dashboard
                </button>

            </div>

        </div>

    )

}

export default Confirmation