import React, { useState, useEffect } from "react"

import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebaseConfig"

export default function Usuarios(props) {

    const [usuarios, setUsuarios] = useState([])

    useEffect( () => {

        const consulartUsuarios = async () => {

            const query = await getDocs(collection(db, "usuarios"))

            setUsuarios(query.docs.map(doc => doc.data()));
        }

        consulartUsuarios();
    }, [])

    return(
        <ul>
            {usuarios.map((usuario, index) => <li key={index}>{usuario.nombre}</li>)}
        </ul>
    )
}