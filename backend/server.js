import express from 'express';
import dotenv from 'dotenv';
import routerRecetas from './routes/recetas.js';
import connectionDB from './config/conectiondb.js';
import cors from 'cors';
import routerUsers from './routes/usuarios.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT||3000;
connectionDB();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use("/recetas", routerRecetas);
app.use("/usuarios", routerUsers);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});