
const User = require('../models/user');

const bcrypt = require('bcryptjs');
const jwt = require ('jsonwebtoken')
const nodemailer = require('nodemailer')
const svgCaptcha = require("svg-captcha");

exports.register = async (req, res) => {
  try {
    const { name, email, password ,phone } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });
    user = new User({ name, email, password ,phone});
    await user.save();
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    res.json({ message: 'Login success' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};


exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password) {
      return res.status(400).send({ message: "Please provide password" });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ email: decode.email });

     
    user.password = password;
    console.log("user password" , user.password)
    let passwordNew = await user.save();
    console.log("NewPassword" , passwordNew)

    return res.status(200).send({ message: "Password reset successfully" });
  } catch (error) {
    return res.status(500).send({ message: "Something went wrong" });
  }
};



 exports.forgotPassword = async (req, res) => {
  try {
    const { email ,captcha } = req.body;

    console.log("Received CAPTCHA:", req.body.captcha);
console.log("Expected CAPTCHA:", req.session.captcha);



    if (!email) {
      return res.status(400).send({ message: "Please provide email" });
    }



    if (!captcha || captcha !== req.session.captcha) {
      return res.status(400).json({ message: "Invalid CAPTCHA" });
    }

    req.session.captcha = null;


    const checkUser = await User.findOne({ email });

    if (!checkUser) {
      return res
        .status(400)
        .send({ message: "User not found please register" });
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const receiver = {
      from: "webdesignwalah@gmail.com",
      to: email,
      subject: "Password Reset Request",
      text: `Click on this link to generate your new password ${process.env.CLIENT_URL}/reset-password/${token}`,
    };

    await transporter.sendMail(receiver);

    return res.status(200).send({
      message: "Password reset link send successfully on your gmail account",
      token
    });
  } catch (error) {
    return res.status(500).send({ message: "Something went wrong" });
  }
};




exports.generateCaptcha = async (req, res) => {
  try {
    const captcha = svgCaptcha.create({
      size: 6,
      noise: 2, 
      color: true,
      background: "#f4f4f4"
    });

    req.session.captcha = captcha.text;

    res.type("svg");
      console.log("Generated CAPTCHA:", captcha.text);
  console.log("Session after setting captcha:", req.session);
    res.status(200).send(captcha.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not generate captcha" });
  }
};



