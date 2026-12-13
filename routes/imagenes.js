const express = require('express');
const router = express.Router();
const Imagen = require('../models/ImagenMedica');
const Paciente = require('../models/paciente');

// Consultar imágenes médicas
router.get('/', async (req, res) => {
    try {
        const imagenes = await Imagen.find()
            .populate('paciente_id', 'nombre apellidos');

        res.json(imagenes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Registrar imagen médica
router.post('/', async (req, res) => {
    try {
        const paciente = await Paciente.findById(
            req.body.paciente_id
        );

        if (!paciente) {
            return res.status(400).json({
                error: 'El paciente no existe'
            });
        }

        const imagen = new Imagen(req.body);
        await imagen.save();

        res.status(201).json(imagen);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar imagen médica
router.put('/:id', async (req, res) => {
    try {
        const imagen = await Imagen.findById(
            req.params.id
        );

        if (!imagen) {
            return res.status(404).json({
                error: 'Imagen no encontrada'
            });
        }

        imagen.set(req.body);

        const paciente = await Paciente.findById(
            imagen.paciente_id
        );

        if (!paciente) {
            return res.status(400).json({
                error: 'El paciente no existe'
            });
        }

        await imagen.save();

        res.json(imagen);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar imagen médica
router.delete('/:id', async (req, res) => {
    try {
        const imagen = await Imagen.findByIdAndDelete(
            req.params.id
        );

        if (!imagen) {
            return res.status(404).json({
                error: 'Imagen no encontrada'
            });
        }

        res.json({
            mensaje: 'Imagen eliminada correctamente'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;

