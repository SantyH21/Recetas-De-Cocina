import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate,useParams } from 'react-router-dom'

export default function EditarReceta() {
    const [recipeData, setRecipeData] = useState({})
    const navigate = useNavigate()
    const{id} = useParams();

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/recetas/${id}`);
                setRecipeData({
                    title: res.data.title || '',
                    time: res.data.time || '',
                    ingredients: Array.isArray(res.data.ingredients) ? res.data.ingredients.join(",") : (res.data.ingredients || ''),
                    instructions: res.data.instructions || ''
                });
            } catch (e) {
                console.error('Error al cargar la receta', e);
            }
        };
        if (id) getData();
    }, [id]);

    const onHandleChange = (e) => {
        let val = (e.target.name === "ingredients") ? e.target.value.split(",") : (e.target.name === "file") ? e.target.files[0] : e.target.value
        setRecipeData(pre => ({ ...pre, [e.target.name]: val }))
    }
    const onHandleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.entries(recipeData).forEach(([key, value]) => {
            formData.append(key, value);
        });
        await axios.put(`http://localhost:5000/recetas/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'authorization': 'bearer ' + localStorage.getItem("token")
            }
        })
            .then(() => navigate("/MisRecetas"));
    }
    return (
        <>
            <div className='container'>
                <form className='form' onSubmit={onHandleSubmit}>
                    <div className='form-control'>
                        <label>Title</label>
                        <input type="text" className='input' name="title" onChange={onHandleChange} value={recipeData.title}></input>
                    </div>
                    <div className='form-control'>
                        <label>Time</label>
                        <input type="text" className='input' name="time" onChange={onHandleChange}  value={recipeData.time}></input>
                    </div>
                    <div className='form-control'>
                        <label>Ingredients</label>
                        <textarea type="text" className='input-textarea' name="ingredients" rows="5" onChange={onHandleChange}  value={recipeData.ingredients}></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Instructions</label>
                        <textarea type="text" className='input-textarea' name="instructions" rows="5" onChange={onHandleChange} value={recipeData.instructions}></textarea>
                    </div>
                    <div className='form-control'>
                        <label>Recipe Image</label>
                        <input type="file" className='input' name="file" onChange={onHandleChange}></input>
                    </div>
                    <button type="submit">Edit Recipe</button>
                </form>
            </div>
        </>
    )
}