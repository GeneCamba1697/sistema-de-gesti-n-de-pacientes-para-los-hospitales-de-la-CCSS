const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');

const Usuario = require('../models/Usuario');
const PersonalMedico = require('../models/PersonalMedico');
const CentroSalud = require('../models/CentroSalud');

// Validar referencias
async function validarReferencias(usuario) {
    if (usuario.personal_id &&
        !await PersonalMedico.exists({
            _id: usuario.personal_id
        })) {
        throw new Error('El personal médico no existe');
    }

    if (usuario.centro_id &&
        !await CentroSalud.exists({
            _id: usuario.centro_id
        })) {
        throw new Error('El centro de salud no existe');
    }
}

// Seleccionar campos permitidos
function datosUsuario(body) {
    const datos = {};
    const campos = [
        'username', 'rol', 'permisos',
        'personal_id', 'centro_id', 'activo'
    ];

    for (const campo of campos) {
        if (body[campo] !== undefined) {
            datos[campo] = body[campo];
        }
    }

    return datos;
}

// Ocultar contraseña
function respuestaUsuario(usuario) {
    const datos = usuario.toObject();
    delete datos.password_hash;
    return datos;
}

// Consultar usuarios
router.get('/', async (req, res) => {
    try {
        const usuarios = await Usuario.find()
            .populate('personal_id', 'nombre apellidos')
            .populate('centro_id', 'nombre');

        res.json(usuarios);
    } catch (error) {
        res.status(500).json({
            error: 'Error al consultar usuarios'
        });
    }
});

// Registrar usuario
router.post('/', async (req, res) => {
    try {
        if (typeof req.body.password !== 'string' ||
            req.body.password.length < 12 ||
            Buffer.byteLength(req.body.password, 'utf8') > 72) {
            return res.status(400).json({
                error: 'Contraseña de mínimo 12 caracteres y máximo 72 bytes'
            });
        }

        const usuario = new Usuario(
            datosUsuario(req.body)
        );

        await validarReferencias(usuario);

        usuario.password_hash = await bcrypt.hash(
            req.body.password, 12
        );

        await usuario.save();

        res.status(201).json(
            respuestaUsuario(usuario)
        );
    } catch (error) {
        res.status(400).json({
            error: 'No se pudo registrar el usuario'
        });
    }
});

// Actualizar usuario
router.put('/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findById(
            req.params.id
        );

        if (!usuario) {
            return res.status(404).json({
                error: 'Usuario no encontrado'
            });
        }

        usuario.set(datosUsuario(req.body));

        await validarReferencias(usuario);

        if (req.body.password !== undefined &&
            req.body.password !== '') {

            if (typeof req.body.password !== 'string' ||
                req.body.password.length < 12 ||
                Buffer.byteLength(req.body.password, 'utf8') > 72) {
                return res.status(400).json({
                    error: 'Contraseña de mínimo 12 caracteres y máximo 72 bytes'
                });
            }

            usuario.password_hash = await bcrypt.hash(
                req.body.password, 12
            );
        }

        await usuario.save();

        res.json(respuestaUsuario(usuario));
    } catch (error) {
        res.status(400).json({
            error: 'No se pudo actualizar el usuario'
        });
    }
});

// Eliminar usuario
router.delete('/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndDelete(
            req.params.id
        );

        if (!usuario) {
            return res.status(404).json({
                error: 'Usuario no encontrado'
            });
        }

        res.json({
            mensaje: 'Usuario eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({
            error: 'No se pudo eliminar el usuario'
        });
    }
});

module.exports = router;