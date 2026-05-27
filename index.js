//importar toda la funcionalida de express
import express from 'express';
import dotenv from 'dotenv'; 
import { conectarDB, supabase} from './db/db.js';
import userRoutes from './routes/user.js';
import  PedidoRoutes from './routes/pedido.js';
import facturaRoutes from './routes/factura.js';

dotenv.config(); //cargar las variables de entorno desde el archivo .env

conectarDB(); //establecer la conexion a la base de datos

// crear la aplicacion de express
   const app = express(); 

//leer el json de las peticiones
    app.use(express.json()); 

//crear la primera ruta
app.get('/', (req, res) => {
  res.json({
    mensaje: 'bienvenido a mi clase de express',
    estado: 'en linea' ,
    version: '1.0.0'
   });
});


//rutas 
app.use('/usuarios', userRoutes);
app.use('/pedidos', PedidoRoutes);
app.use('/facturas', facturaRoutes);



//definir el puerto 
const PORT = 3000;

//poner a escuchar el servidor

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});




