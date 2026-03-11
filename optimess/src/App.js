import React, { useState } from "react"

import Login from "./components/Login"
import Menu from "./components/Menu"
import Confirmation from "./components/Confirmation"
import Dashboard from "./components/Dashboard"
import Surplus from "./components/Surplus"

import "./styles.css"

function App() {

  const [page, setPage] = useState("login")

  const [confirmed, setConfirmed] = useState(0)
  const [skipped, setSkipped] = useState(0)
  const [credits, setCredits] = useState(0)

  if (page === "login") {
    return <Login setPage={setPage} />
  }

  return (

    <div>

      {/* NAVBAR */}

      <div className="navbar">

        <div className="nav-title">
          OptiMess
        </div>

        <div className="nav-buttons">

          <button onClick={() => setPage("menu")}>
            Menu
          </button>

          <button onClick={() => setPage("dashboard")}>
            Dashboard
          </button>

          <button onClick={() => setPage("surplus")}>
            Surplus
          </button>

        </div>

      </div>

      {/* PAGE CONTENT */}

      <div className="page">

        {page === "menu" &&

          <Menu
            setPage={setPage}
            confirmed={confirmed}
            setConfirmed={setConfirmed}
            skipped={skipped}
            setSkipped={setSkipped}
            credits={credits}
            setCredits={setCredits}
          />
        }

        {page === "confirm" &&
          <Confirmation setPage={setPage} credits={credits} />
        }

        {page === "dashboard" &&
          <Dashboard setPage={setPage} confirmed={confirmed} skipped={skipped} />
        }

        {page === "surplus" &&
          <Surplus setPage={setPage} />
        }

      </div>

    </div>

  )

}

export default App