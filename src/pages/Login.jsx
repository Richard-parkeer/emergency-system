import { useState } from 'react'

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth'

import { auth } from '../firebase/config'

function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const register = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      alert("Usuario registrado.")

    } catch (error) {

      alert(error.message)

    }

  }

  const login = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      )

      alert("Inicio de sesión exitoso.")

    } catch (error) {

      alert(error.message)

    }

  }

  return (

    <div style={{

      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#0f172a"

    }}>

      <div style={{

        background: "rgba(30, 41, 59, 0.6)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.08)",
        padding: "45px",
        borderRadius: "28px",
        width: "360px",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        boxShadow: "0 8px 35px rgba(0,0,0,0.4)"

      }}>

        <h1 style={{

  color: "white",
  textAlign: "center",
  letterSpacing: "-1px",
  fontWeight: "800",
  fontSize: "38px",
  marginBottom: "10px"

}}>
  Sistema de Emergencias
</h1>
<p style={{

  color: "#94a3b8",
  textAlign: "center",
  lineHeight: "1.7",
  marginBottom: "20px",
  fontSize: "15px"

}}>
  Plataforma digital diseñada para facilitar
  la atención rápida ante situaciones de emergencia,
  acceso a protocolos y localización inmediata.
</p>
<div style={{

  background: "rgba(37,99,235,0.12)",
  border: "1px solid rgba(59,130,246,0.25)",
  padding: "14px",
  borderRadius: "14px",
  marginBottom: "10px"

}}>

  <p style={{

    color: "#bfdbfe",
    fontSize: "14px",
    lineHeight: "1.6"

  }}>
    Recomendación:
    activa tu ubicación antes de solicitar ayuda.
  </p>

</div>

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}

          style={{

            padding: "16px",
            borderRadius: "14px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            color: "white",
            fontSize: "15px",
            outline: "none"

          }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}

          style={{

            padding: "16px",
            borderRadius: "14px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.04)",
            color: "white",
            fontSize: "15px",
            outline: "none"

          }}
        />

        <button
          onClick={login}

          style={{

            padding: "16px",
            background: "linear-gradient(135deg, #2563eb, #3b82f6)",
            color: "white",
            border: "none",
            borderRadius: "14px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "15px",
            boxShadow: "0 10px 25px rgba(37,99,235,0.35)"

          }}
        >
          Iniciar sesión
        </button>

        <button
          onClick={register}

          style={{

            padding: "16px",
            background: "linear-gradient(135deg, #dc2626, #ef4444)",
            color: "white",
            border: "none",
            borderRadius: "14px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "15px",
            boxShadow: "0 10px 25px rgba(220,38,38,0.35)"

          }}
        >
          Registrarse
        </button>

      </div>

    </div>

  )

}

export default Login