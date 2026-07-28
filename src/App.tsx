import { useEffect } from "react";
import { supabase } from "./lib/supabase";

function App() {

  async function obtenerTareas() {
    const { data, error } = await supabase
      .from("tasks")
      .select("*");

    console.log(data);

    if (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    obtenerTareas();
  }, []);

  return (
    <div>
      <h1>Lista de tareas</h1>
    </div>
  );
}

export default App;