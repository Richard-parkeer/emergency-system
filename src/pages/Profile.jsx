import { auth } from '../firebase/config'
import { signOut } from 'firebase/auth'

function Profile() {

  const user = auth.currentUser

  const logout = async () => {

    try {

      await signOut(auth)

      alert("Sesión cerrada")

    } catch (error) {

      console.log(error)

    }

  }

return (

  <div style={{

    minHeight: "100vh",
    background: "#020617",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "25px"

  }}>

    <div style={{

      width: "100%",
      maxWidth: "500px",
      background: "rgba(30,41,59,0.65)",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "28px",
      padding: "40px",
      boxShadow:
      "0 8px 30px rgba(0,0,0,0.35)",
      transition: "0.3s ease"

    }}
    onMouseEnter={(e) => {

  e.currentTarget.style.transform =
  "translateY(-3px)"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.transform =
  "translateY(0px)"

}}>

      <h1 style={{

        fontSize: "38px",
        fontWeight: "800",
letterSpacing: "-1px",
        marginBottom: "25px"

      }}>
        Perfil
      </h1>
      <div style={{

  width: "90px",
  height: "90px",
  borderRadius: "50%",
  background:
  "linear-gradient(135deg, #2563eb, #3b82f6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "32px",
  fontWeight: "700",
  marginBottom: "30px",
  boxShadow:
  "0 10px 30px rgba(37,99,235,0.35)"

}}>
  {user?.email?.charAt(0).toUpperCase()}
</div>

      <div style={{
        marginBottom: "20px"
      }}>

        <p style={{
          color: "#94a3b8",
          marginBottom: "8px"
        }}>
          Correo electrónico
        </p>

        <h2>
          {user?.email}
        </h2>

      </div>

      <div style={{
        marginBottom: "20px"
      }}>

        <p style={{
          color: "#94a3b8",
          marginBottom: "8px"
        }}>
          ID del usuario
        </p>

        <h2 style={{
          fontSize: "15px",
          wordBreak: "break-all"
        }}>
          {user?.uid}
        </h2>

      </div>

      <div>

        <p style={{
          color: "#94a3b8",
          marginBottom: "8px"
        }}>
          Estado
        </p>

        <h2 style={{
          color: "#22c55e"
        }}>
          Sesión activa
        </h2>

      </div>

    </div>

  </div>

)

}

export default Profile