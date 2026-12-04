const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Registrar usuario
const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        const existe = await Usuario.findOne({ email })

        if (existe) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        const passwordHash = await bcrypt.hash(password, 10)

        const usuario = await Usuario.create({
            nombre,
            email,
            password: passwordHash
        })

        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        res.status(500).json({
            mensaje: 'Error al registrar usuario'
        })
    }
}

// Iniciar sesion
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        const usuario = await Usuario.findOne({ email })

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        const coincide = await bcrypt.compare(password, usuario.password)

        if (!coincide) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesion'
        })
    }
}

module.exports = { registro, login }