import {Router} from 'express';

//importamos la logica de los controladores
import {usuarios, crearUsuario, actualizarUsuario, eliminarUsuario} from '../controllers/user.js';

 const router = Router();

 //definimos las rutas para los usuarios
    router.get('/', usuarios);
    router.post('/crear', crearUsuario);
    router.put('/actualizar/:id', actualizarUsuario);
    router.delete('/eliminar/:id', eliminarUsuario);

export default router;

    