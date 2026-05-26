import { Link } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase/config'

function Navbar() {
    const logout = async () => {

  await signOut(auth)

}

  return (

    <nav style={{

      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      rowGap: "15px",
      alignItems: "center",
      gap: "35px",
      padding: "18px",
      paddingLeft: "30px",
paddingRight: "30px",
      background: "rgba(15, 23, 42, 0.8)",
backdropFilter: "blur(14px)",
borderBottom:
"1px solid rgba(255,255,255,0.06)",
boxShadow:
"0 8px 30px rgba(0,0,0,0.25)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      position: "sticky",
      top: 0,
      zIndex: 1000

    }}>

      <Link style={linkStyle} to="/"
      onMouseEnter={(e) => {

  e.currentTarget.style.color = "#60a5fa"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.color = "#f8fafc"

}}>
        Inicio
      </Link>

      <Link style={linkStyle} to="/emergency"
      onMouseEnter={(e) => {

  e.currentTarget.style.color = "#60a5fa"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.color = "#f8fafc"

}}>
        Emergencia
      </Link>

      <Link style={linkStyle} to="/contacts"
      onMouseEnter={(e) => {

  e.currentTarget.style.color = "#60a5fa"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.color = "#f8fafc"

}}>
        Contactos
      </Link>

      <Link style={linkStyle} to="/hospitals"
      onMouseEnter={(e) => {

  e.currentTarget.style.color = "#60a5fa"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.color = "#f8fafc"

}}>
        Hospitales
      </Link>

      <Link style={linkStyle} to="/profile"
      onMouseEnter={(e) => {

  e.currentTarget.style.color = "#60a5fa"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.color = "#f8fafc"

}}>
        Perfil
      </Link>

      <Link style={linkStyle} to="/numbers"
      onMouseEnter={(e) => {

  e.currentTarget.style.color = "#60a5fa"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.color = "#f8fafc"

}}>
  Emergencias
</Link>
<Link style={linkStyle} to="/protocols"
onMouseEnter={(e) => {

  e.currentTarget.style.color = "#60a5fa"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.color = "#f8fafc"

}}>
  Protocolos
</Link>
<button

  onClick={logout}

  style={{

    padding: "10px 18px",
    background: "linear-gradient(135deg, #dc2626, #ef4444)",
    border: "none",
    borderRadius: "12px",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 8px 20px rgba(220,38,38,0.35)"

  }}
>
  Salir
</button>

    </nav>

  )

}

const linkStyle = {

  color: "#f8fafc",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "15px",
  letterSpacing: "0.3px",
  transition: "all 0.3s ease",
  paddingBottom: "3px"

}

export default Navbar