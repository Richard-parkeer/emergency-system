import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

function Emergency() {

  const [location, setLocation] = useState(null)
  const [alertActivated, setAlertActivated] = useState(false)

  const getLocation = () => {

    navigator.geolocation.getCurrentPosition(

      (position) => {

        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        })

      },

      () => {
        alert("No se pudo obtener la ubicación")
      }

    )

  }

  const activateAlert = () => {

    if (!location) {

      alert("Primero obtén tu ubicación")
      return

    }

    setAlertActivated(true)

  }

  return (

    <div style={{

      padding: "25px",
      textAlign: "center",
      minHeight: "100vh",
      background:
"radial-gradient(circle at top, #1e293b 0%, #020617 70%)",

minHeight: "100vh",
color: "white",
      color: "white"

    }}>

      <h1 style={{

        fontSize: "clamp(40px, 8vw, 60px)",
        marginBottom: "10px",
        textShadow:
"0 10px 30px rgba(239,68,68,0.25)",
        fontWeight: "700"

      }}>
        Emergencia
      </h1>

      <p style={{

        color: "#cbd5e1",
        marginBottom: "30px",
        fontSize: "18px"

      }}>
        Comparte tu ubicación y solicita ayuda rápidamente.
      </p>

      <button
        onClick={getLocation}

        style={{

          marginTop: "20px",
          padding: "16px 32px",
          background: "linear-gradient(135deg, #dc2626, #ef4444)",
          color: "white",
          border: "none",
          borderRadius: "16px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "16px",
          transition: "0.3s ease",
boxShadow:
"0 10px 30px rgba(220,38,38,0.35)"

        }}
        onMouseEnter={(e) => {

  e.currentTarget.style.transform =
  "scale(1.03)"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.transform =
  "scale(1)"

}}
      >
        Obtener ubicación
      </button>

      <button
        onClick={activateAlert}

        style={{

          marginTop: "20px",
          marginLeft: "10px",
          padding: "16px 32px",
          background: "linear-gradient(135deg, #2563eb, #3b82f6)",
          color: "white",
          border: "none",
          borderRadius: "16px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "16px",
          transition: "0.3s ease",
          boxShadow: "0 10px 25px rgba(37,99,235,0.35)"

        }}
        onMouseEnter={(e) => {

  e.currentTarget.style.transform =
  "scale(1.03)"

}}

onMouseLeave={(e) => {

  e.currentTarget.style.transform =
  "scale(1)"

}}
      >
        Activar alerta
      </button>

      {

        location && (

          <div style={{
            marginTop: "30px"
          }}>

            <h2>
              Tu ubicación
            </h2>

            <p>
              Latitud: {location.latitude}
            </p>

            <p>
              Longitud: {location.longitude}
            </p>

            <div style={{
              marginTop: "30px"
            }}>

              <MapContainer
                center={[location.latitude, location.longitude]}
                zoom={15}

                style={{

                  height: "400px",
                  width: "100%",
                  borderRadius: "20px"

                }}
              >

                <TileLayer
                  attribution='&copy; OpenStreetMap contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker
                  position={[location.latitude, location.longitude]}
                >

                  <Popup>
                    Tu ubicación actual
                  </Popup>

                </Marker>

              </MapContainer>

            </div>

          </div>

        )

      }

      {

        alertActivated && (

          <div style={{

            marginTop: "40px",
            background: "rgba(37,99,235,0.15)",
            border: "1px solid rgba(59,130,246,0.3)",
            padding: "25px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.35)"

          }}>

            <h2 style={{
              color: "#60a5fa",
              marginBottom: "10px"
            }}>
              ALERTA ACTIVADA
            </h2>

            <p>
              Tu ubicación fue enviada correctamente.
            </p>

            <p style={{
              marginTop: "10px",
              color: "#cbd5e1"
            }}>
              Esperando respuesta de servicios de emergencia.
            </p>

          </div>

        )

      }

    </div>

  )

}

export default Emergency