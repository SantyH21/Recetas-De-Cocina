import mongoose from 'mongoose';

const esquemaReceta = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    ingredients: {
        type: Array,
        required: true,
    },
    instructions: {
        type: String,
        required: true,
    },
    time: {
        type: String,
    },
    coverImg: {
        type: String,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
    },

}, { timestamps: true })

export default mongoose.model('Receta', esquemaReceta);