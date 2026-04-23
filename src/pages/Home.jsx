import logo from '../assets/images/Combined-Shape.svg'
import oval from '../assets/images/Oval.svg'
import Path from '../assets/images/Path.svg'
import '../App.css'
import Sidebar from '../components/Sidebar'
import InvoicesPage from '../components/InvoicesPage'

import React from 'react'

function Home() {
    return (
    <div className="app-layout">
        <Sidebar />
        <main className="app-main">
            <InvoicesPage />
        </main>
    </div>
    )
}

export default Home