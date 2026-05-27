import "dotenv/config"; //variable de entorno para la conexion a la base de datos
import { createClient } from "@supabase/supabase-js";// importar la libreria de supabase

//crear la conexion a la base de datos utlizando las variables de entorno
const superbaseUrl = process.env.SUPERBASE_URL;
const superbaseKey = process.env.SUPERBASE_KEY;

//verificar que las variables de entorno se hayan cargado correctamente
if (!superbaseUrl || !superbaseKey) {
    console.error("❌Error: Las variables de entorno SUPERBASE_URL y SUPERBASE_KEY no están definidas.");
    process.exit(1); 
}

//conexion a la base de datos de supabase
export const supabase = createClient(superbaseUrl, superbaseKey);

export const conectarDB = () => {
    console.log("✅Conexión a la base de datos establecida correctamente.");
};