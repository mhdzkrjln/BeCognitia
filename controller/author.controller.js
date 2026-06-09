const { Author, Book } = require("../models");
const { response } = require("../helpers/response.formater");

module.exports = {
  create: async (req, res) => {
    try {
      const author = await Author.create({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
      });

      return res.status(201).json(response(201, "created", author));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },

  getAll: async (req, res) => {
    try {
      const authors = await Author.findAll({
        include: Book,
      });
      return res.status(201).json(response(200, "success", authors));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },

  getById: async (req, res) => {
    try {
      const author = await Author.findByPk(req.params.id, {
        include: Book,
      });

      if (!author) {
        return res.status(404).json({
          message: "Author not found",
        });
      }

      res.status(200).json(author);
      return res.status(201).json(response(200, "success", item));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },

  update: async (req, res) => {
    try {
      await Author.update(
        {
          first_name: req.body.first_name,
          last_name: req.body.last_name,
        },
        {
          where: {
            id: req.params.id,
          },
        },
      );
      const updatedAuthor = await Author.findByPk(id);
      return res.status(200).json(response(200, "author updated", updatedAuthor));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },

  delete: async (req, res) => {
    try {
      await Author.destroy({
        where: {
          id: req.params.id,
        },
      });
      return res.status(200).json(response(200, "author deleted"));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
};
