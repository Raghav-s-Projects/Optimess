import React from "react";
import { db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

function Menu({ setPage, confirmed, setConfirmed, skipped, setSkipped, credits, setCredits }) {

    const confirmMeal = async () => {

        await setDoc(doc(db, "responses", "student1"), {
            status: "confirm",
            credits: credits,
            timestamp: Date.now()
        });

        setConfirmed(confirmed + 1);
        setPage("confirm");

    };

    const skipMeal = async () => {

        await setDoc(doc(db, "responses", "student1"), {
            status: "skip",
            credits: credits + 5,
            timestamp: Date.now()
        });

        setSkipped(skipped + 1);
        setCredits(credits + 5);

        setPage("confirm");

    };

    return (

        <div className="container">

            <div className="card">

                <h2>Today's Lunch Menu</h2>

                <div className="menu-item">Rice</div>
                <div className="menu-item">Dal</div>
                <div className="menu-item">Paneer Butter Masala</div>
                <div className="menu-item">Salad</div>

                <h3>Confirm Meal</h3>

                <button onClick={confirmMeal}>
                    Confirm
                </button>

                <button className="secondary" onClick={skipMeal}>
                    Skip
                </button>

                <hr />

                <h3>Navigation</h3>

                <button onClick={() => setPage("dashboard")}>
                    Go to Dashboard
                </button>

                <button onClick={() => setPage("surplus")}>
                    Go to Surplus
                </button>

            </div>

        </div>

    );

}

export default Menu;