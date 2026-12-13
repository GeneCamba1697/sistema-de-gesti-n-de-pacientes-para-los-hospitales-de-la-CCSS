const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password_hash: {
        type: String,
        required: true,
        select: false
    },
    rol: {
        type: String,
        enum: ['Administrador', 'Medico', 'Recepcion'],
        default: 'Recepcion'
    },
    permisos: [String],
    personal_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalMedico'
    },
    centro_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CentroSalud'
    },
    activo: {
        type: Boolean,
        default: true
    }
}, {
    collection: 'usuarios',
    timestamps: true
});

module.exports = mongoose.models.Usuario ||
    mongoose.model('Usuario', usuarioSchema);