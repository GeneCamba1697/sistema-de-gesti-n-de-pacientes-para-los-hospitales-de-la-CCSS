const mongoose = require('mongoose');

const auditoriaSchema = new mongoose.Schema({
    usuario_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    paciente_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Paciente'
    },
    accion: {
        type: String,
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    ip: String
}, {
    collection: 'auditoria_accesos',
    timestamps: true
});

module.exports = mongoose.models.AuditoriaAcceso ||
    mongoose.model('AuditoriaAcceso', auditoriaSchema);