/**
 * ✅ Test para verificar que el componente Usuarios muestra correctamente los datos desde Firestore (Emulador)
 */
import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { collection, setDoc, doc } from "firebase/firestore";
import React from "react";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import Usuarios from "./Usuarios";

jest.setTimeout(30000); // por si el emulador tarda

test("muestra los usuarios desde Firestore", async () => {
  // 🧩 Inicializamos el entorno del emulador
  const testEnv = await initializeTestEnvironment({
    projectId: "testing-ifes",
    firestore: {
      host: "127.0.0.1",
      port: 8080,
    },
  });

  // 🔹 Obtenemos una referencia a Firestore sin usuario autenticado
  const db = testEnv.unauthenticatedContext().firestore();

  // 🔹 Insertamos datos falsos
  const usuariosColeccion = collection(db, "usuarios");
  await setDoc(doc(usuariosColeccion, "1"), { nombre: "Juan Perez" });
  await setDoc(doc(usuariosColeccion, "2"), { nombre: "Ana Morales" });

  // 🔹 Renderizamos el componente usando el mismo db del emulador
  render(<Usuarios db={db} />);

  // 🔹 Verificamos que los nombres aparezcan
  await waitFor(() => {
    expect(screen.getByText("Juan Perez")).toBeInTheDocument();
    expect(screen.getByText("Ana Morales")).toBeInTheDocument();
  });

  // 🔹 Limpiamos el entorno
  await testEnv.cleanup();
});
