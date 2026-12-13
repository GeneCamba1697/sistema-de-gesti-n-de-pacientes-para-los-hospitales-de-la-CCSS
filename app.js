
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

app.use(express.static('public'));

// Importaciones
const pacientesRoutes = require('./routes/pacientes');
const consultasRoutes = require('./routes/consultas');
const centrosRoutes = require('./routes/centros');
const personalRoutes = require('./routes/personal');
const laboratoriosRoutes = require('./routes/laboratorios');
const imagenesRoutes = require('./routes/imagenes');
const cirugiasRoutes = require('./routes/cirugias');
const usuariosRoutes = require('./routes/usuarios');
const auditoriaRoutes = require('./routes/auditoria');
const reportesRoutes = require('./routes/reportes');

// Disparadores automaticos
const auditarPacientes = require('./services/disparadores');

// Rutas de la aplicacion
app.use('/api/pacientes', auditarPacientes, pacientesRoutes);
app.use('/api/consultas', consultasRoutes);
app.use('/api/centros', centrosRoutes);
app.use('/api/personal', personalRoutes);
app.use('/api/laboratorios', laboratoriosRoutes);
app.use('/api/imagenes', imagenesRoutes);
app.use('/api/cirugias', cirugiasRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/auditoria', auditoriaRoutes);
app.use('/api/reportes', reportesRoutes);

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Sistema de Gestión de Pacientes CCSS');
});

async function iniciarServidor() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('Conexión exitosa a MongoDB');
        console.log('Base de datos: gestion_pacientes_ccss');

        app.listen(PORT, () => {
            console.log(`Servidor funcionando en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error de conexión:', error.message);
        process.exit(1);
    }
}

iniciarServidor();
