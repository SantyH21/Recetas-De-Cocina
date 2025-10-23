import Usuario from '../models/UsuarioMod.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const RegistroUsuario = async (req, res) => {
    const { email, password} = req.body;
    if (!email || !password ) {
        return res.status(400).json({ msg: 'Faltan datos' });
    }

    let usuario = await Usuario.findOne({ email: email });
    if (usuario) {
        return res.status(400).json({ msg: 'El usuario ya existe' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const usuarioNuevo = await Usuario.create({ email, password: hashedPassword});
    let token = jwt.sign({ email, id: usuarioNuevo._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    return res.status(200).json({ token,user: usuarioNuevo });
}

const LoginUsuario = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ msg: 'Faltan datos' });
    }
    let usuario = await Usuario.findOne({ email: email });
    if (usuario && (await bcrypt.compare(password, usuario.password))) {
        let token = jwt.sign({ email, id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(200).json({ token, user: usuario });
    } else {
        return res.status(400).json({ msg: 'Usuario o contraseña incorrecta' });
    }
}

const PerfilUsuario = async (req, res) => {
    const usuario = await Usuario.findById(req.params.id);
    if (usuario) {
        return res.status(200).json({ email:usuario.email });
    } else {
        return res.status(404).json({ msg: 'Usuario no encontrado' });
    }
}

export { RegistroUsuario, LoginUsuario, PerfilUsuario };