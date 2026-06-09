const { Fine, Loan } = require("../models");
const { response } = require('../helpers/response.formater')

module.exports = {
  getAll: async (req, res) => {
    try {
      const fines = await Fine.findAll({
        include: Loan,
      });
      return res.status(200).json(response(200, "success", fines));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  getById: async (req, res) => {
    try {
      const fine = await Fine.findByPk(req.params.id, {
        include: Loan,
      });

      if (!fine) {
        return res.status(404).json({
          message: "Fine not found",
        });
      }

      return res.status(200).json(response(200, "success", fine));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  update: async (req, res) => {
    try {
      await Fine.update(req.body, {
        where: {
          id: req.params.id,
        },
      });

      return res.status(200).json(response(200, "updated"));
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};
