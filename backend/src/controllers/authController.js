const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

console.log("JWT_SECRET =", process.env.JWT_SECRET);

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const user = await User.createUser(username, email, password);

    res.status(201).json({
      message: "Kayıt başarılı",
      user
    });
  } catch (error) {
    console.error("REGISTER ERROR 👉", error);
    res.status(500).json({ error: "Register hatası" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Kullanıcı bulunamadı" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Şifre yanlış" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: "Giriş başarılı",
      token
    });
  } catch (error) {
    console.error("LOGIN ERROR 👉", error);
    res.status(500).json({ error: "Login hatası" });
  }
};

module.exports = {
  register,
  login
};
