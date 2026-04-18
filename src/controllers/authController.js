const User = require("../models/User");
const generateToken = require("../utils/generateToken");

const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Nombre, correo y contrasena son obligatorios.",
    });
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    return res.status(409).json({
      message: "El usuario ya existe.",
    });
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
  });

  return res.status(201).json({
    message: "Usuario registrado correctamente.",
    user,
    token: generateToken(user._id),
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Correo y contrasena son obligatorios.",
    });
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select(
    "+password"
  );

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      message: "Credenciales invalidas.",
    });
  }

  return res.status(200).json({
    message: "Inicio de sesion exitoso.",
    user: user.toJSON(),
    token: generateToken(user._id),
  });
};

const getProfile = async (req, res) => {
  return res.status(200).json({
    user: req.user,
  });
};

module.exports = {
  register,
  login,
  getProfile,
};
