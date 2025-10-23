import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'
import { MdAccessTime } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa6";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import axios from 'axios';

export const Recetas = () => {
    const AllRecetas = useLoaderData();
    let path = window.location.pathname === '/MisRecetas' ? true : false;

    const onDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/recetas/${id}`);
            // refrescar la página o refetch (sustituir por mejor manejo de estado si lo prefieres)
            window.location.reload();
        } catch (err) {
            console.error('Error al eliminar:', err);
        }
    }

    if (!AllRecetas) return null;

    return (
        <>
            <div className='card-container'>
                {
                    AllRecetas.map((item) => {
                        return (
                            <div key={item._id} className='card'>
                                <img src={`http://localhost:5000/images/${item.coverImg}`} width="120px" height="100px" alt={item.title} />
                                <div className='card-body'>
                                    <div className='title'>{item.title}</div>
                                    <div className='icons'>
                                        <div className='timer'><MdAccessTime /></div>
                                        {(!path) ? <FaRegHeart /> :
                                            <div className='action'>
                                                <Link to={`/EditarReceta/${item._id}`} className="editIcon"><CiEdit /></Link>
                                                <MdDeleteOutline onClick={() => onDelete(item._id)} className='deleteIcon' />
                                            </div>}
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}