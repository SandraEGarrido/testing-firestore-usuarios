/**
 * ✅ Test para verificar que el componente Usuarios muestra correctamente los datos desde Firestore (Emulador)
 */
import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { collection, setDoc, doc } from "firebase/firestore";
import React from "react";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import Usuarios from "./Usuarios";

// Aumenta el tiempo máximo del test (por si el emulador tarda)
jest.setTimeout(30000);

let testEnv;
let db;

// 🔹 Antes de todos los tests: inicializamos el entorno Firebase local
beforeAll(async () => {
  console.log("✅ Conectado al emulador Firestore en localhost:8080");
  testEnv = await initializeTestEnvironment({
    projectId: "demo-testing-ifes",
    firestore: {
      host: "127.0.0.1",
      port: 8080,
    },
  });

  // Creamos el Firestore del entorno de test (sin autenticación)
  db = testEnv.unauthenticatedContext().firestore();
});

// 🔹 Limpieza del DOM entre tests
afterEach(() => {
  cleanup();
});

// 🔹 Al finalizar todos los tests, cerramos el entorno
afterAll(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
  await new Promise((resolve) => setTimeout(resolve, 500));
});

test("muestra los usuarios desde Firestore", async () => {
  // 🧱 Insertamos datos falsos en la colección 'usuarios' del emulador
  const usuariosColeccion = collection(db, "usuarios");
  await setDoc(doc(usuariosColeccion, "1"), { nombre: "Juan Perez" });
  await setDoc(doc(usuariosColeccion, "2"), { nombre: "Ana Morales" });

  // 🧩 Renderizamos el componente de React
  render(<Usuarios />);

  // 🔍 Verificamos que los nombres aparecen en pantalla
  await waitFor(() => {
    expect(screen.getByText("Juan Perez")).toBeInTheDocument();
    expect(screen.getByText("Ana Morales")).toBeInTheDocument();
  });
});
