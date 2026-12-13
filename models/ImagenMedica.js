const mongoose = require('mongoose');

const imagenMedicaSchema = new mongoose.Schema({
    paciente_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },
    tipo: {
        type: String,
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    metadatos: {
        equipo: String,
        region: String,
        formato: String
    },
    archivo_id: {
        type: mongoose.Schema.Types.ObjectId
    },
    informe: String
}, {
    collection: 'imagenes_medicas',
    timestamps: true
});

module.exports = mongoose.models.ImagenMedica ||
    mongoose.model('ImagenMedica', imagenMedicaSchema);
