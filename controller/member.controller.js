const { Member, User } = require("../models");
const { response } = require('../helpers/response.formater')

module.exports = {
  getProfile: async (req, res) => {
    try {
      const member = await Member.findOne({
        where: {
          user_id: req.user.id,
        },
        include: User,
      });

      return res.status(200).json(response(200, "success", member));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  getAll: async (req, res) => {
    try {
      const members = await Member.findAll({
        include: User,
      });

      return res.status(200).json(response(200, "success", members));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  updateProfile: async (req, res) => {
    try {
      await Member.update(
        {
          first_name: req.body.first_name,
          last_name: req.body.last_name,
        },
        {
          where: {
            user_id: req.user.id,
          },
        },
      );

      return res.status(200).json(response(200, "updated"));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
};