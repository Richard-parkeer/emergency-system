import { useEffect, useState } from 'react'

import { onAuthStateChanged } from 'firebase/auth'

import { auth } from './firebase/config'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Home from './pages/Home'
import Emergency from './pages/Emergency'
import Contacts from './pages/Contacts'
import Hospitals from './pages/Hospitals'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import EmergencyNumbers from './pages/EmergencyNumbers'
import Protocols from './pages/Protocols'

function App() {
  const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true)
useEffect(() => {

  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {

    setUser(currentUser)
    setLoading(false)

  })

  return () => unsubscribe()

}, [])
if (loading) {

  return (

    <div style={{

      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#020617",
      color: "white",
      fontSize: "22px"

    }}>

      Cargando...

    </div>

  )

}
  return (
    <BrowserRouter>
      <div>

{user && <Navbar />}

        <Routes>

  {

    !user ? (

      <Route
        path="*"
        element={<Login />}
      />

    ) : (

      <>

        <Route path="/" element={<Home />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/hospitals" element={<Hospitals />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/numbers" element={<EmergencyNumbers />} />
        <Route path="/protocols" element={<Protocols />} />

      </>

    )

  }

</Routes>

      </div>
    </BrowserRouter>
  )
}

export default App