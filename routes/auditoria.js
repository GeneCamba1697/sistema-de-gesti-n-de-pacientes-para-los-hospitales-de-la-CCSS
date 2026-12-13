const express = require('express');
const router = express.Router();

const Auditoria = require('../models/AuditoriaAcceso');
const Usuario = require('../models/Usuario');
const Paciente = require('../models/paciente');

// Validar referencias
async function validarReferencias(datos) {
    const usuario = await Usuario.findById(
        datos.usuario_id
    );

    if (!usuario) {
        throw new Error('El usuario no existe');
    }

    if (datos.paciente_id) {
        const paciente = await Paciente.findById(
            datos.paciente_id
        );

        if (!paciente) {
            throw new Error('El paciente no existe');
        }
    }
}

// Consultar registros de auditoría
router.get('/', async (req, res) => {
    try {
        const registros = await Auditoria.find()
            .populate('usuario_id', 'username rol')
            .populate('paciente_id', 'nombre apellidos')
            .sort({ fecha: -1 });

        res.json(registros);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Registrar auditoría de prueba
router.post('/', async (req, res) => {
    try {
        const registro = new Auditoria({
            usuario_id: req.body.usuario_id,
            paciente_id: req.body.paciente_id,
            accion: req.body.accion,
            ip: req.ip
        });

        await validarReferencias(registro);
        await registro.save();

        res.status(201).json(registro);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar registro de prueba
router.put('/:id', async (req, res) => {
    try {
        const registro = await Auditoria.findById(
            req.params.id
        );

        if (!registro) {
            return res.status(404).json({
                error: 'Registro no encontrado'
            });
        }

        registro.accion = req.body.accion;
        await registro.save();

        res.json(registro);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Eliminar registro de prueba
router.delete('/:id', async (req, res) => {
    try {
        const registro = await Auditoria.findByIdAndDelete(
            req.params.id
        );

        if (!registro) {
            return res.status(404).json({
                error: 'Registro no encontrado'
            });
        }

        res.json({
            mensaje: 'Registro eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

module.exports = router;