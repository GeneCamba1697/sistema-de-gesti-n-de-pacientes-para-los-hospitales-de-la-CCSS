const express = require('express');
const router = express.Router();
const PersonalMedico = require('../models/PersonalMedico');
const CentroSalud = require('../models/CentroSalud');

// Consultar personal médico
router.get('/', async (req, res) => {
    try {
        const personal = await PersonalMedico.find()
            .populate('centro_id', 'nombre');

        res.json(personal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Registrar personal médico
router.post('/', async (req, res) => {
    try {
        const centro = await CentroSalud.findById(
            req.body.centro_id
        );

        if (!centro) {
            return res.status(400).json({
                error: 'El centro de salud no existe'
            });
        }

        const medico = new PersonalMedico(req.body);
        await medico.save();

        res.status(201).json(medico);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar personal médico
router.put('/:id', async (req, res) => {
    try {
        if (req.body.centro_id !== undefined) {
            const centro = await CentroSalud.findById(
                req.body.centro_id
            );

            if (!centro) {
                return res.status(400).json({
                    error: 'El centro de salud no existe'
                });
            }
        }

        const medico = await PersonalMedico.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!medico) {
            return res.status(404).json({
                error: 'Médico no encontrado'
            });
        }

        res.json(medico);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar personal médico
router.delete('/:id', async (req, res) => {
    try {
        const medico = await PersonalMedico.findByIdAndDelete(
            req.params.id
        );

        if (!medico) {
            return res.status(404).json({
                error: 'Médico no encontrado'
            });
        }

        res.json({
            mensaje: 'Médico eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;
