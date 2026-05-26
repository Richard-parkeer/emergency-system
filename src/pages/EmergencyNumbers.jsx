function EmergencyNumbers() {

const numbers = [

  {
    name: "Cruz Roja",
    phone: "6411256214",
    color: "#ef4444"
  },

  {
    name: "Policía Municipal",
    phone: "6413250519",
    color: "#2563eb"
  },

  {
    name: "Bomberos",
    phone: "6413260692",
    color: "#ea580c"
  },

  {
    name: "Protección Civil",
    phone: "6629485485",
    color: "#eab308"
  }

]

  return (

    <div style={{

      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      padding: "40px"

    }}>

      <h1 style={{
        marginBottom: "30px"
      }}>
        Servicios de emergencia Benjamín Hill
      </h1>

      <div style={{

        display: "flex",
        flexDirection: "column",
        gap: "20px"

      }}>

        {
          numbers.map((item, index) => (

            <a
              key={index}
              href={`tel:${item.phone}`}
              onMouseEnter={(e) => {
  e.currentTarget.style.transform = "scale(1.02)"
}}

onMouseLeave={(e) => {
  e.currentTarget.style.transform = "scale(1)"
}}

              style={{

                background: "rgba(30,41,59,0.65)",
backdropFilter: "blur(12px)",
border: "1px solid rgba(255,255,255,0.08)",
                padding: "20px",
                borderRadius: "15px",
                textDecoration: "none",
                color: "white",
                fontSize: "18px",
                fontWeight: "600",
                boxShadow: `0 10px 30px ${item.color}40`,
transition: "0.3s ease",
                transition: "0.3s"

              }}
            >

              <h2 style={{
  color: item.color,
  marginBottom: "10px"
}}>
  {item.name}
</h2>

              <p style={{
                marginTop: "10px",
                color: "#cbd5e1"
              }}>
                {item.phone}
              </p>

            </a>

          ))
        }

      </div>

    </div>

  )

}

export default EmergencyNumbers