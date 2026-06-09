const { Book, Author, Loan } = require("../models");
const { Op } = require("sequelize");
const { response } = require("../helpers/response.formater");

module.exports = {
  create: async (req, res) => {
    try {
      const book = await Book.create({
        title: req.body.title,
        category: req.body.category,
        publisher: req.body.publisher,
        publish_year: req.body.publish_year,
        copies_owned: req.body.copies_owned,
        author_id: req.body.author_id,
        img_url: req.file.filename,
      });

      return res.status(201).json(response(201, "created", book));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  getAll: async (req, res) => {
    try {
      const { title, sortBy, order } = req.query;
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const { count, rows } = await Book.findAndCountAll({
        where: title
          ? {
              title: {
                [Op.like]: `%${title}%`,
              },
            }
          : {},
        include: Author,
        order: sortBy && order ? [[sortBy, order]] : [["id", "ASC"]],
        limit: limit,
        offset: offset,
      });

      const formatPagination = {
        data: rows,
        limit: limit,
        rangeData: offset + 1 + "-" + (offset + rows.length),
        currentPage: page,
        totalPage: Math.ceil(count / limit),
        total: count,
      };

      return res.status(200).json(response(200, "success", formatPagination));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  getById: async (req, res) => {
    try {
      const book = await Book.findByPk(req.params.id, {
        include: Author,
      });

      return res.status(200).json(response(200, "success", book));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  update: async (req, res) => {
    try {
      await Book.update(req.body, {
        where: {
          id: req.params.id,
        },
      });
      return res.status(200).json(response(200, "updated"));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  delete: async (req, res) => {
    const { id } = req.params;
    try {
      const book = await Book.findByPk(id);
      if (!book) {
        return res.status(404).json({
          message: "Gagal menghapus. Buku tidak ditemukan.",
        });
      }
      const activeLoan = await Loan.findOne({ where: { book_id: id } });
      if (activeLoan) {
        return res.status(400).json({
          message:
            "Buku tidak bisa dihapus karena masih memiliki riwayat peminjaman di sistem.",
        });
      }
      await book.destroy();
      return res.status(200).json(response(200, "deleted"));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
};
