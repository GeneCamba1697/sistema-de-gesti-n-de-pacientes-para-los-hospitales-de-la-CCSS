const mongoose = require('mongoose');

const personalMedicoSchema = new mongoose.Schema({
    cedula: {
        type: String,
        required: true,
        unique: true
    },
    nombre: {
        type: String,
        required: true
    },
    apellidos: {
        type: String,
        required: true
    },
    especialidad: String,
    num_colegiado: String,
    centro_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CentroSalud',
        required: true
    },
    activo: {
        type: Boolean,
        default: true
    }
}, {
    collection: 'personal_medico',
    timestamps: true
});

module.exports = mongoose.model(
    'PersonalMedico', personalMedicoSchema
);