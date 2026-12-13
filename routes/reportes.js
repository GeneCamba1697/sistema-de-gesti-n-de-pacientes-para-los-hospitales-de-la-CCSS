const express = require('express');
const router = express.Router();

const procedimientos =
    require('../services/procedimientos');

// Resumen general
router.get('/general', async (req, res) => {
    try {
        res.json(
            await procedimientos.resumenGeneral()
        );
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Pacientes por sexo
router.get('/pacientes-sexo', async (req, res) => {
    try {
        res.json(
            await procedimientos.pacientesPorSexo()
        );
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Consultas por estado
router.get('/consultas-estado', async (req, res) => {
    try {
        res.json(
            await procedimientos.consultasPorEstado()
        );
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Cirugias por estado
router.get('/cirugias-estado', async (req, res) => {
    try {
        res.json(
            await procedimientos.cirugiasPorEstado()
        );
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Consultas por paciente
router.get('/consultas-paciente', async (req, res) => {
    try {
        res.json(
            await procedimientos.consultasPorPaciente()
        );
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;

