import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

function Hospitals() {

  const hospitals = [

    {
      name: "Hospital General",
      lat: 31.3089,
      lng: -110.9458
    },

    {
      name: "Cruz Roja",
      lat: 31.3010,
      lng: -110.9380
    }

  ]

  return (

    <div style={{
      padding: "30px"
    }}>

      <h1>
        Hospitales cercanos 🏥
      </h1>

      <MapContainer
        center={[31.3089, -110.9458]}
        zoom={13}
        style={{
          height: "500px",
          width: "100%",
          borderRadius: "15px",
          marginTop: "20px"
        }}
      >

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {
          hospitals.map((hospital, index) => (

            <Marker
              key={index}
              position={[hospital.lat, hospital.lng]}
            >

              <Popup>
                {hospital.name}
              </Popup>

            </Marker>

          ))
        }

      </MapContainer>

    </div>

  )

}

export default Hospitals