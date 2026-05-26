function Protocols() {

const protocols = [

  {

    title: "Incendios",
    icon: "🔥",

    steps: [

      "Mantener la calma.",
      "Llamar inmediatamente al 911.",
      "Evacuar el lugar.",
      "No utilizar elevadores.",
      "Cubrir nariz y boca si hay humo."

    ]

  },

  {

    title: "Accidentes automovilísticos",
    icon: "🚗",

    steps: [

      "Verificar el estado de las personas.",
      "Llamar a emergencias.",
      "No mover heridos graves.",
      "Mantener distancia del tráfico.",
      "Esperar ayuda profesional."

    ]

  },

  {

    title: "Desmayos",
    icon: "⚠️",

    steps: [

      "Colocar a la persona acostada.",
      "Elevar ligeramente las piernas.",
      "Aflojar ropa ajustada.",
      "No dar alimentos ni bebidas.",
      "Solicitar ayuda médica."

    ]

  },

  {

    title: "Primeros auxilios",
    icon: "🩺",

    steps: [

      "Mantener la calma.",
      "Evaluar la situación.",
      "Pedir ayuda profesional.",
      "Evitar acciones riesgosas.",
      "Proteger a la persona."

    ]

  }

]

  return (

    <div 
    onMouseEnter={(e) => {
  e.currentTarget.style.transform = "scale(1.02)"
}}

onMouseLeave={(e) => {
  e.currentTarget.style.transform = "scale(1)"
}}
    style={{

      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      padding: "40px"

    }}>

      <h1 style={{
        marginBottom: "40px"
      }}>
        Protocolos de emergencia
      </h1>

      <div 
      onMouseEnter={(e) => {
  e.currentTarget.style.transform = "scale(1.02)"
}}

onMouseLeave={(e) => {
  e.currentTarget.style.transform = "scale(1)"
}}
      style={{

        display: "flex",
        flexDirection: "column",
        gap: "25px"

      }}>

        {

          protocols.map((protocol, index) => (

            <div
            onMouseEnter={(e) => {
  e.currentTarget.style.transform = "scale(1.02)"
}}

onMouseLeave={(e) => {
  e.currentTarget.style.transform = "scale(1)"
}}
              key={index}

              style={{

                background: "rgba(30,41,59,0.65)",
backdropFilter: "blur(12px)",
border: "1px solid rgba(255,255,255,0.08)",
                padding: "25px",
                borderRadius: "20px",
                transition: "0.3s ease",
cursor: "pointer",
                boxShadow: "0 4px 15px rgba(0,0,0,0.3)"

              }}
            >

              <h2 style={{
                marginBottom: "15px"
              }}>
                {protocol.icon} {protocol.title}
              </h2>

              <ul style={{
                lineHeight: "1.8"
              }}>

                {

                  protocol.steps.map((step, stepIndex) => (

                    <li key={stepIndex}>
                      {step}
                    </li>

                  ))

                }

              </ul>

            </div>

          ))

        }

      </div>

    </div>

  )

}

export default Protocols