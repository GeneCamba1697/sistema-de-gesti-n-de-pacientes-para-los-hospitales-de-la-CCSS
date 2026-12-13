const Auditoria = require('../models/AuditoriaAcceso');
const Usuario = require('../models/Usuario');

function auditarPacientes(req, res, next) {

    const acciones = {
        POST: 'Registro automatico de paciente',
        PUT: 'Actualizacion automatica de paciente',
        DELETE: 'Eliminacion automatica de paciente'
    };

    const accion = acciones[req.method];

    if (!accion) {
        return next();
    }

    const respuestaOriginal = res.json.bind(res);

    res.json = function (datos) {

        res.locals.pacienteAuditado =
            datos?._id || datos?.paciente?._id ||
            req.params.id;

        return respuestaOriginal(datos);
    };

    res.on('finish', async () => {

        if (res.statusCode < 200 ||
            res.statusCode >= 300) {
            return;
        }

        try {

            const usuario = await Usuario.findOne({
                username: 'admin_ccss',
                activo: true
            });

            if (!usuario) {
                console.log('Usuario de auditoria no encontrado');
                return;
            }

            const pacienteId =
                res.locals.pacienteAuditado ||
                req.path.split('/').filter(Boolean)[0];

            await Auditoria.create({
                usuario_id: usuario._id,
                paciente_id: pacienteId || undefined,
                accion: accion,
                fecha: new Date(),
                ip: req.ip
            });

            console.log('Auditoria registrada: ' + accion);

        } catch (error) {

            console.error(
                'Error de auditoria:', error.message
            );
        }
    });

    next();
}

module.exports = auditarPacientes;