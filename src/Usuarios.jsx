import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db as defaultDb } from "../firebaseConfig"; // 👈 renombramos el db original

export default function Usuarios({ db = defaultDb }) { // 👈 si no se pasa db, usa el de firebaseConfig
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    const consultarUsuarios = async () => {
      const query = await getDocs(collection(db, "usuarios"));
      setUsuarios(query.docs.map((doc) => doc.data()));
    };

    consultarUsuarios();
  }, [db]); // 👈 se ejecuta si cambia el db

  return (
    <ul>
      {usuarios.map((usuario, i) => (
        <li key={i}>{usuario.nombre}</li>
      ))}
    </ul>
  );
}
