const express = require('express');
const router = express.Router();
const CentroSalud = require('../models/CentroSalud');

// Consultar centros de salud
router.get('/', async (req, res) => {
    try {
        const centros = await CentroSalud.find();
        res.json(centros);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Registrar centro de salud
router.post('/', async (req, res) => {
    try {
        const centro = new CentroSalud(req.body);
        await centro.save();
        res.status(201).json(centro);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar centro de salud
router.put('/:id', async (req, res) => {
    try {
        const centro = await CentroSalud.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!centro) {
            return res.status(404).json({
                error: 'Centro no encontrado'
            });
        }

        res.json(centro);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar centro de salud
router.delete('/:id', async (req, res) => {
    try {
        const centro = await CentroSalud.findByIdAndDelete(
            req.params.id
        );

        if (!centro) {
            return res.status(404).json({
                error: 'Centro no encontrado'
            });
        }

        res.json({
            mensaje: 'Centro eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;


