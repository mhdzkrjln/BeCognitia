const bcrypt = require("bcrypt");
const { User, Member } = require("../models");
const { generateToken } = require("../helpers/jwt");
const { response } = require('../helpers/response.formater')

module.exports = {
  register: async (req, res) => {
    try {
      const { username, email, password, role, first_name, last_name, created_at } =
        req.body;

      const existingUser = await User.findOne({
        where: { email },
      });

      if (existingUser) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }

      const hash = await bcrypt.hash(password, 10);

      const user = await User.create({
        username,
        email,
        password: hash,
        role: req.body.role,
        created_at: new Date()
      });

      await Member.create({
        user_id: user.id,
        first_name,
        last_name,
        join_date: new Date(),
      });

      return res.status(201).json(response(201, "register success"));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({
        where: { email },
      });

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const isValid = await bcrypt.compare(password, user.password);

      if (!isValid) {
        return res.status(401).json({
          message: "Invalid",
        });
      }

      const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
      });

      const format = {
        token: token
      }

      return res.status(200).json(response(200, "success", format));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  deleteUser: async (req, res) => {
    try {
      await User.destroy({
        where: {
          id: req.params.id,
        },
      });

      return res.status(200).json(response(200, "success"));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
};