import React from 'react'
import foodRecipe from '../assets/foodRecipe.png'
import { Recetas } from '../components/Recetas'
import { useNavigate } from 'react-router-dom'


export const Home = () => {
    const navigate = useNavigate();

    return (
        <>
            <section className='home'>
                <div className='left'>
                    <h1>Recetas de Cocina</h1>
                    <h5>Encuentra las mejores recetas de cocina para todos los gustos y ocasiones. Desde platos tradicionales hasta creaciones innovadoras, nuestra colección de recetas te inspirará a cocinar con pasión y creatividad. ¡Explora, prueba y disfruta de la gastronomía en su máxima expresión!</h5>
                    <button onClick={()=>navigate('/NuevaReceta')}>Compartir tu Recetas</button>
                </div>
                <div className='right'>
                    <img src={foodRecipe} width="320px" height="300px"></img>
                </div>
            </section>

            <div className='bg'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#254154ff" fillOpacity="1" d="M0,96L18.5,117.3C36.9,139,74,181,111,170.7C147.7,160,185,96,222,106.7C258.5,117,295,203,332,202.7C369.2,203,406,117,443,90.7C480,64,517,96,554,122.7C590.8,149,628,171,665,170.7C701.5,171,738,149,775,138.7C812.3,128,849,128,886,128C923.1,128,960,128,997,154.7C1033.8,181,1071,235,1108,234.7C1144.6,235,1182,181,1218,170.7C1255.4,160,1292,192,1329,176C1366.2,160,1403,96,1422,64L1440,32L1440,320L1421.5,320C1403.1,320,1366,320,1329,320C1292.3,320,1255,320,1218,320C1181.5,320,1145,320,1108,320C1070.8,320,1034,320,997,320C960,320,923,320,886,320C849.2,320,812,320,775,320C738.5,320,702,320,665,320C627.7,320,591,320,554,320C516.9,320,480,320,443,320C406.2,320,369,320,332,320C295.4,320,258,320,222,320C184.6,320,148,320,111,320C73.8,320,37,320,18,320L0,320Z"></path></svg>
            </div>

            <div className='recipe'>
                <Recetas/>
            </div>
        </>
    )
}
