import express from 'express';
import { getAllRecetas,getReceta,createReceta,updateReceta,deleteReceta,upload } from '../controller/recetasCont.js';
import verifyToken from '../middleware/auth.js';

const routerRecetas = express.Router();   

routerRecetas.get('/',getAllRecetas); //get all 
routerRecetas.get('/:id',getReceta); //get by id
routerRecetas.post('/',verifyToken,upload.single('file'),createReceta); //create
routerRecetas.put('/:id',upload.single('file'),updateReceta); //update by id
routerRecetas.delete('/:id',deleteReceta); //delete by id

export default routerRecetas;