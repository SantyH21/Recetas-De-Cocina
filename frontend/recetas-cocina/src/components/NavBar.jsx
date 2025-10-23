import React, { useEffect } from 'react'
import Modal from './Modal'
import InputFormLog  from './InputFormLog'
import { NavLink } from 'react-router-dom';

export const NavBar = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    let token = localStorage.getItem('token');
    const [isLogin, setIsLogin] = React.useState(token ? false : true);

    useEffect(() => {
        setIsLogin(token ? false : true);
    }, [token]);

    const checkLogin = () => {
        if(token){
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setIsLogin(true);
        }else{
        setIsOpen(true);
        }
    }
    return (
        <>
            <header>
                <h2>Foodies</h2>
                <ul>
                    <li ><NavLink to="/">Home</NavLink></li>
                    <li onClick={()=> isLogin && setIsOpen(true)}><NavLink to={!isLogin ? "/MisRecetas" : "/"}>Mis Recetas</NavLink></li>
                    <li onClick={()=> isLogin && setIsOpen(true)}><NavLink to={!isLogin ? "/Favoritos" : "/"}>Favoritos</NavLink></li>
                    <li onClick={checkLogin}><p className='login'>{(isLogin) ? "Iniciar" : "Salir"}</p></li>
                </ul>
            </header>
            {(isOpen) && <Modal onClose={() => setIsOpen(false)}><InputFormLog setIsOpen={()=>setIsOpen(false)} /></Modal>}
        </>
    )
}