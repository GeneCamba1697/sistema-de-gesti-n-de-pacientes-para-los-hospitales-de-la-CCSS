
/*
 * Sistema de Gestión de Pacientes CCSS
 * Lógica de negocio equivalente a procedimientos
 * Base de datos: MongoDB
 */

const mongoose = require('mongoose');
const Paciente = require('../models/Paciente');
const Consulta = require('../models/Consulta');

// PROCEDIMIENTO 1: Registrar paciente
async function registrarPaciente(datos) {
    const existente = await Paciente.findOne({
        identificacion: datos.identificacion
    });

    if (existente) {
        throw new Error('El paciente ya está registrado');
    }

    const paciente = new Paciente(datos);
    return await paciente.save();
}

// PROCEDIMIENTO 2: Registrar consulta médica
async function registrarConsulta(datos) {
    if (!mongoose.isValidObjectId(datos.pacienteId)) {
        throw new Error('ID de paciente inválido');
    }

    const paciente = await Paciente.findById(datos.pacienteId);

    if (!paciente) {
        throw new Error('El paciente no existe');
    }

    const consulta = new Consulta(datos);
    return await consulta.save();
}

// PROCEDIMIENTO 3: Resumen de consultas por estado
async function resumenConsultas() {
    return await Consulta.aggregate([
        {
            $group: {
                _id: '$estado',
                total: { $sum: 1 }
            }
        },
        {
            $sort: { _id: 1 }
        }
    ]);
}

module.exports = {
    registrarPaciente,
    registrarConsulta,
    resumenConsultas
};

const mongooseReportes = require('mongoose');

// Resumen general del sistema
async function resumenGeneral() {

    const db = mongooseReportes.connection.db;

    const colecciones = [
        'pacientes',
        'consultas',
        'centros_salud',
        'personal_medico',
        'resultados_laboratorio',
        'imagenes_medicas',
        'cirugias',
        'usuarios',
        'auditoria_accesos'
    ];

    const resumen = {};

    for (const nombre of colecciones) {

        resumen[nombre] = await db
            .collection(nombre)
            .countDocuments({});
    }

    return resumen;
}

// Reporte de pacientes por sexo
async function pacientesPorSexo() {

    return mongooseReportes.connection.db
        .collection('pacientes')
        .aggregate([
            {
                $group: {
                    _id: '$sexo',
                    cantidad: { $sum: 1 }
                }
            },
            {
                $sort: { cantidad: -1 }
            }
        ]).toArray();
}

// Reporte de consultas por estado
async function consultasPorEstado() {

    return mongooseReportes.connection.db
        .collection('consultas')
        .aggregate([
            {
                $group: {
                    _id: '$estado',
                    cantidad: { $sum: 1 }
                }
            },
            {
                $sort: { cantidad: -1 }
            }
        ]).toArray();
}

// Reporte de cirugias por estado
async function cirugiasPorEstado() {

    return mongooseReportes.connection.db
        .collection('cirugias')
        .aggregate([
            {
                $group: {
                    _id: '$estado',
                    cantidad: { $sum: 1 }
                }
            }
        ]).toArray();
}

// Reporte de consultas por paciente
async function consultasPorPaciente() {

    return mongooseReportes.connection.db
        .collection('consultas')
        .aggregate([
            {
                $group: {
                    _id: '$pacienteId',
                    cantidad: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: 'pacientes',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'paciente'
                }
            },
            {
                $unwind: '$paciente'
            },
            {
                $project: {
                    _id: 0,
                    paciente: {
                        $concat: [
                            '$paciente.nombre',
                            ' ',
                            '$paciente.apellidos'
                        ]
                    },
                    cantidad: 1
                }
            },
            {
                $sort: { cantidad: -1 }
            }
        ]).toArray();
}

// Exportar nuevos procedimientos
module.exports.resumenGeneral = resumenGeneral;
module.exports.pacientesPorSexo = pacientesPorSexo;
module.exports.consultasPorEstado = consultasPorEstado;
module.exports.cirugiasPorEstado = cirugiasPorEstado;
module.exports.consultasPorPaciente = consultasPorPaciente;