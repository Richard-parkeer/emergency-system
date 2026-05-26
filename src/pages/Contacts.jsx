import { useState, useEffect } from 'react'
import { db } from '../firebase/config'
import { collection, addDoc, getDocs } from 'firebase/firestore'

function Contacts() {

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [contacts, setContacts] = useState([])
  useEffect(() => {

  loadContacts()

}, [])

const loadContacts = async () => {

  try {

    const querySnapshot = await getDocs(collection(db, "contacts"))

    const contactsList = []

    querySnapshot.forEach((doc) => {

      contactsList.push({
        id: doc.id,
        ...doc.data()
      })

    })

    setContacts(contactsList)

  } catch (error) {

    console.log(error)

  }

}

const addContact = async () => {

  if (name === '' || phone === '') {
    alert('Completa todos los campos')
    return
  }

  const newContact = {
    name,
    phone
  }

  try {

    await addDoc(collection(db, "contacts"), newContact)
    loadContacts()

    setContacts([...contacts, newContact])

    setName('')
    setPhone('')

    alert('Contacto guardado en Firebase 🔥')

  } catch (error) {

    console.log(error)
    alert('Error al guardar')

  }

}

  return (

    <div style={{
      padding: "40px"
    }}>

      <h1>
        Contactos de emergencia 📞
      </h1>

      <div style={{
        marginTop: "30px"
      }}>

        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px"
          }}
        />

        <input
          type="text"
          placeholder="Teléfono"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{
            padding: "10px",
            marginRight: "10px"
          }}
        />

        <button
          onClick={addContact}
          style={{
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Agregar
        </button>

      </div>

      <div style={{
        marginTop: "40px"
      }}>

        {
          contacts.map((contact, index) => (

            <div
              key={index}
              style={{
                backgroundColor: "#f1f1f1",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "10px"
              }}
            >

              <h3>
                {contact.name}
              </h3>

              <p>
                {contact.phone}
              </p>

            </div>

          ))
        }

      </div>

    </div>

  )
}

export default Contacts