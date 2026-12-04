require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
const puerto = process.env.PORT || 3000

app.use(express.json())

app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexion a MongoDB exitosa')

        app.listen(puerto, () => {
            console.log('Servidor corriendo en http://localhost:' + puerto)
        })
    })
    .catch(error => {
        console.log('Error de conexion:', error.message)
    })