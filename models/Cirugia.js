const mongoose = require('mongoose');

const cirugiaSchema = new mongoose.Schema({
    paciente_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },
    cirujano_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalMedico',
        required: true
    },
    centro_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CentroSalud',
        required: true
    },
    tipo: {
        type: String,
        required: true
    },
    estado: {
        type: String,
        enum: ['Programada', 'Realizada', 'Cancelada'],
        default: 'Programada'
    },
    fecha_programada: {
        type: Date,
        required: true
    },
    ruta_quirurgica: [{
        etapa: String,
        hora: String
    }]
}, {
    collection: 'cirugias',
    timestamps: true
});

module.exports = mongoose.models.Cirugia ||
    mongoose.model('Cirugia', cirugiaSchema);
