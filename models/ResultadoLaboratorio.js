const mongoose = require('mongoose');

const resultadoLaboratorioSchema = new mongoose.Schema({
    paciente_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },
    consulta_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Consulta',
        required: true
    },
    tipo_prueba: {
        type: String,
        required: true
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    resultados: [{
        parametro: String,
        valor: String,
        unidad: String,
        rango_ref: String
    }]
}, {
    collection: 'resultados_laboratorio',
    timestamps: true
});

module.exports = mongoose.model(
    'ResultadoLaboratorio',
    resultadoLaboratorioSchema
);
