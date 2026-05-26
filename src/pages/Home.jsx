import { FaHospital, FaMapMarkedAlt, FaExclamationTriangle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function Home() {
const navigate = useNavigate()
  return (

    <div style={{

      minHeight: "100vh",
      background: "radial-gradient(circle at top, #1e293b 0%, #020617 70%)",
      color: "white",
      display: "flex",
      flexWrap: "wrap",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "25px"

    }}>

    <h1 style={{

  fontSize: "clamp(45px, 8vw, 80px)",
  fontWeight: "800",
  letterSpacing: "-2px",
  lineHeight: "1.1",
  textShadow: "0 5px 25px rgba(255,255,255,0.08)",
  marginBottom: "20px"

}}>
  Sistema inteligente
  <br />
  de emergencias
</h1>

      <p style={{

  color: "#cbd5e1",
  fontSize: "20px",
  maxWidth: "750px",
  margin: "0 auto",
  marginTop: "10px",
  lineHeight: "1.8"

}}>
  Plataforma digital diseñada para asistencia inmediata,
  protocolos preventivos y acceso rápido a servicios de emergencia.
</p>
<button

  style={{

    marginTop: "35px",
    padding: "18px 36px",
    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
    border: "none",
    borderRadius: "18px",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 12px 30px rgba(37,99,235,0.35)"

  }}
>
  Solicitar ayuda
</button>

<p style={{

  marginTop: "18px",
  color: "#94a3b8",
  fontSize: "14px"

}}>
  Disponible las 24 horas.
</p>

      <div style={{
        marginTop: "70px",
        display: "flex",
        gap: "28px",
        flexWrap: "wrap",
        justifyContent: "center",
flexWrap: "wrap"
      }}>

        <div
        onClick={() => navigate('/emergency')}
style={{

  background: "rgba(30, 41, 59, 0.6)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.08)",
  padding: "35px",
  borderRadius: "24px",
  width: "100%",
  maxWidth: "320px",
  transition: "all 0.3s ease",
  cursor: "pointer",
  minHeight: "240px",
justifyContent: "center",
  boxShadow: "0 8px 30px rgba(0,0,0,0.35), 0 0 25px rgba(59,130,246,0.08)"

}}

  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.03)"
    e.currentTarget.style.boxShadow =
"0 15px 40px rgba(0,0,0,0.45)"
e.currentTarget.style.border =
"1px solid rgba(96,165,250,0.4)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)"
    e.currentTarget.style.boxShadow =
"0 8px 30px rgba(0,0,0,0.35)"
e.currentTarget.style.border =
"1px solid rgba(255,255,255,0.08)"
  }}
>
<FaExclamationTriangle
  size={45}
  style={{
    marginBottom: "20px",
    color: "#ef4444"
  }}
/>
         <h2 style={{

  fontWeight: "700",
  letterSpacing: "0.5px",
  marginBottom: "15px"

}}>
  Emergencias
</h2>

        <p style={{

  color: "#cbd5e1",
  lineHeight: "1.7"

}}>
  Envía alertas rápidamente.
</p>

        </div>

        <div

        onClick={() => navigate('/contacts')}

style={{

  background: "rgba(30, 41, 59, 0.6)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.08)",
  padding: "35px",
  borderRadius: "24px",
  width: "100%",
  maxWidth: "320px",
  transition: "all 0.3s ease",
  cursor: "pointer",
  minHeight: "240px",
justifyContent: "center",
  boxShadow: "0 8px 30px rgba(0,0,0,0.35), 0 0 25px rgba(59,130,246,0.08)"

}}

  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.03)"
    e.currentTarget.style.boxShadow =
"0 15px 40px rgba(0,0,0,0.45)"
e.currentTarget.style.border =
"1px solid rgba(96,165,250,0.4)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)"
    e.currentTarget.style.boxShadow =
"0 8px 30px rgba(0,0,0,0.35)"
e.currentTarget.style.border =
"1px solid rgba(255,255,255,0.08)"
  }}
>
<FaMapMarkedAlt
  size={45}
  style={{
    marginBottom: "20px",
    color: "#3b82f6"
  }}
/>
          <h2 style={{

  fontWeight: "700",
  letterSpacing: "0.5px",
  marginBottom: "15px"

}}>
  Ubicación
</h2>

          <p style={{

  color: "#cbd5e1",
  lineHeight: "1.7"

}}>
  Comparte tu ubicación en tiempo real.
</p>

        </div>

       <div
       onClick={() => navigate('/hospitals')}
style={{

  background: "rgba(30, 41, 59, 0.6)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.08)",
  padding: "35px",
  borderRadius: "24px",
  width: "100%",
  maxWidth: "320px",
  transition: "all 0.3s ease",
  cursor: "pointer",
  minHeight: "240px",
justifyContent: "center",
color: "#cbd5e1",
lineHeight: "1.7",
  boxShadow: "0 8px 30px rgba(0,0,0,0.35), 0 0 25px rgba(59,130,246,0.08)"

}}

  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.03)"
    e.currentTarget.style.boxShadow =
"0 15px 40px rgba(0,0,0,0.45)"
e.currentTarget.style.border =
"1px solid rgba(96,165,250,0.4)"
  }}

  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)"
    e.currentTarget.style.boxShadow =
"0 8px 30px rgba(0,0,0,0.35)"
e.currentTarget.style.border =
"1px solid rgba(255,255,255,0.08)"
  }}
>
<FaHospital
  size={45}
  style={{
    marginBottom: "20px",
    color: "#22c55e"
  }}
/>
          <h2 style={{

  fontWeight: "700",
  letterSpacing: "0.5px",
  marginBottom: "15px"

}}>
  Hospitales
</h2>

          <p style={{

  color: "#cbd5e1",
  lineHeight: "1.7"

}}>
  Encuentra ayuda médica rápidamente.
</p>
        </div>

      </div>

    </div>

  )

}

export default Home