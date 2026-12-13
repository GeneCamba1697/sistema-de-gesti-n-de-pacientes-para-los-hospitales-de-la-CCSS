const mongoose = require('mongoose');

const centroSaludSchema = new mongoose.Schema({
    codigo: {
        type: String,
        required: true,
        unique: true
    },
    nombre: {
        type: String,
        required: true
    },
    tipo: {
        type: String,
        required: true
    },
    provincia: String,
    canton: String,
    direccion: String,
    servicios: [String],
    activo: {
        type: Boolean,
        default: true
    }
}, {
    collection: 'centros_salud',
    timestamps: true
});

module.exports = mongoose.model(
    'CentroSalud', centroSaludSchema
);
