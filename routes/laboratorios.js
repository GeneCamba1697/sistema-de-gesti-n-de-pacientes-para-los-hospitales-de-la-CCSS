const express = require('express');
const router = express.Router();
const Resultado = require('../models/ResultadoLaboratorio');
const Paciente = require('../models/paciente');
const Consulta = require('../models/consulta');

// Verificar referencias
async function validarReferencias(datos) {
    const paciente = await Paciente.findById(
        datos.paciente_id
    );

    const consulta = await Consulta.findById(
        datos.consulta_id
    );

    if (!paciente || !consulta) {
        throw new Error(
            'El paciente o la consulta no existe'
        );
    }
}

// Consultar resultados
router.get('/', async (req, res) => {
    try {
        const resultados = await Resultado.find()
            .populate('paciente_id', 'nombre apellidos')
            .populate('consulta_id');

        res.json(resultados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Registrar resultado
router.post('/', async (req, res) => {
    try {
        await validarReferencias(req.body);

        const resultado = new Resultado(req.body);
        await resultado.save();

        res.status(201).json(resultado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar resultado
router.put('/:id', async (req, res) => {
    try {
        const resultado = await Resultado.findById(
            req.params.id
        );

        if (!resultado) {
            return res.status(404).json({
                error: 'Resultado no encontrado'
            });
        }

        resultado.set(req.body);
        await validarReferencias(resultado);
        await resultado.save();

        res.json(resultado);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar resultado
router.delete('/:id', async (req, res) => {
    try {
        const resultado = await Resultado.findByIdAndDelete(
            req.params.id
        );

        if (!resultado) {
            return res.status(404).json({
                error: 'Resultado no encontrado'
            });
        }

        res.json({
            mensaje: 'Resultado eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;