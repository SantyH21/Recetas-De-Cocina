import express from 'express';
import { RegistroUsuario, LoginUsuario, PerfilUsuario } from '../controller/usuarioCont.js';
const routerUsers = express.Router();

routerUsers.post('/register',RegistroUsuario);
routerUsers.post('/login',LoginUsuario);
routerUsers.get('/profile/:id',PerfilUsuario);

export default routerUsers;
