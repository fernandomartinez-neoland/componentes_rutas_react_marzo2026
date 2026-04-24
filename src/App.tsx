import { useState } from "react";
import Form from "./components/forms/form";

function App() {
  const titulo="fernando"
  return (
    <>
    <h1>Titulo</h1>
      <Form  nombre={titulo}/>
      <button>Enviar</button>
    </>
  );
}

export default App;
