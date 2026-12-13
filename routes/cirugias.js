const express = require('express');
const router = express.Router();

const Cirugia = require('../models/Cirugia');
const Paciente = require('../models/paciente');
const PersonalMedico = require('../models/PersonalMedico');
const CentroSalud = require('../models/CentroSalud');

// Validar referencias
async function validarReferencias(datos) {
    const paciente = await Paciente.findById(
        datos.paciente_id
    );

    const cirujano = await PersonalMedico.findById(
        datos.cirujano_id
    );

    const centro = await CentroSalud.findById(
        datos.centro_id
    );

    if (!paciente || !cirujano || !centro) {
        throw new Error(
            'El paciente, cirujano o centro no existe'
        );
    }
}

// Consultar cirugías
router.get('/', async (req, res) => {
    try {
        const cirugias = await Cirugia.find()
            .populate('paciente_id', 'nombre apellidos')
            .populate('cirujano_id', 'nombre apellidos')
            .populate('centro_id', 'nombre');

        res.json(cirugias);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Registrar cirugía
router.post('/', async (req, res) => {
    try {
        await validarReferencias(req.body);

        const cirugia = new Cirugia(req.body);
        await cirugia.save();

        res.status(201).json(cirugia);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar cirugía
router.put('/:id', async (req, res) => {
    try {
        const cirugia = await Cirugia.findById(
            req.params.id
        );

        if (!cirugia) {
            return res.status(404).json({
                error: 'Cirugía no encontrada'
            });
        }

        cirugia.set(req.body);
        await validarReferencias(cirugia);
        await cirugia.save();

        res.json(cirugia);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar cirugía
router.delete('/:id', async (req, res) => {
    try {
        const cirugia = await Cirugia.findByIdAndDelete(
            req.params.id
        );

        if (!cirugia) {
            return res.status(404).json({
                error: 'Cirugía no encontrada'
            });
        }

        res.json({
            mensaje: 'Cirugía eliminada correctamente'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;