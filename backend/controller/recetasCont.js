import Receta from "../models/RecetasMod.js";
import multer from 'multer';

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images');
    },
    filename: function (req, file, cb) {
        const filename = Date.now() + '-' + file.fieldname;
        cb(null, filename);
    }
});

const upload = multer({ storage: storage });

const getAllRecetas = async (req, res) => {

    const recetas = await Receta.find();
    if (!recetas) {
        return res.status(404).json({ message: 'Receta no encontrada' });
    };
    return res.json(recetas);
};

const getReceta = async (req, res) => {

    const receta = await Receta.findById(req.params.id);
    if (!receta) {
        return res.status(404).json({ message: 'Receta no encontrada' });
    };
    return res.json(receta);
};

const createReceta = async (req, res) => {
    console.log(req.user);
    const { title, ingredients, instructions, time } = req.body;

    if (!title || !ingredients || !instructions) {
        return res.status(400).json({ message: 'Faltan datos obligatorios' });
    }

    const nuevaReceta = await Receta.create({
        title,
        ingredients,
        instructions,
        time,
        coverImg: req.file.filename,
        createdBy: req.user._id
    });

    return res.json(nuevaReceta);
};

const updateReceta = async(req, res) => {    
    
    const { title, ingredients, instructions, time } = req.body;

    let receta = await Receta.findById(req.params.id);
    if (!receta) {
        return res.status(404).json({ message: 'Receta no encontrada' });
    }
    await Receta.findByIdAndUpdate(req.params.id, {...req.body,coverImg:req.file.filename}, {new: true});
     res.json({title, ingredients, instructions, time});

};

const deleteReceta = async (req, res) => {

    try {
        await Receta.deleteOne({_id:req.params.id});
        res.json({message: 'Receta eliminada'});
    } catch (error) {
        return res.status(500).json({ message: 'Error al eliminar la receta' });
    }
};

export { getAllRecetas, getReceta, createReceta, updateReceta, deleteReceta, upload };