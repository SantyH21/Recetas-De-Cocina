import React from 'react'
import axios from 'axios';

export default function InputFormLog({ setIsOpen }) {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [isLogin, setIsLogin] = React.useState(false);
    const [error, setError] = React.useState('');

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        let endpoint = (isLogin) ? "register" : "login";
        try {
            const res = await axios.post(`http://localhost:5000/usuarios/${endpoint}`, { email, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            setIsOpen();
        } catch (err) {
            setError(err.response?.data?.msg || 'Error en la solicitud');
        }
    }
    return (
        <form className='form' onSubmit={handleOnSubmit}>
            <div className='form-control'>
                <label>Email</label>
                <input type="email" className='input' onChange={(e) => setEmail(e.target.value)} required></input>
            </div>
            <div className='form-control'>
                <label>Password</label>
                <input type="password" className='input' onChange={(e) => setPassword(e.target.value)} required></input>
            </div>
            <button type="submit" style={{ backgroundColor: 'black', color: 'white' }}>
                {(isLogin) ? "Registrarte" : "Iniciar Sesión"}
            </button>
            <br />
            {(error != "") && <h6 className='error'>{error}</h6>}
            <p style={{ marginTop: '10px' }} onClick={() => setIsLogin(pre => !pre)}>{(isLogin) ? "Ya tienes una cuenta" : "Crear nuevo usuario"}</p>
        </form>
    );

}