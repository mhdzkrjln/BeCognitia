const { Loan, Book, Member, Fine } = require("../models");
const { response } = require('../helpers/response.formater')

module.exports = {
  create: async (req, res) => {
    try {
      const { book_id, member_id, loan_date, due_date, return_date } = req.body;

      const book = await Book.findByPk(book_id);

      if (!book) {
        return res.status(404).json({ message: "Buku tidak ditemukan." });
      }
      if (book.copies_owned <= 0) {
        return res
          .status(400)
          .json({ message: "Stok buku habis, tidak bisa meminjam." });
      }
      const loan = await Loan.create({
        book_id,
        member_id,
        loan_date,
        due_date,
        return_date,
      });

      book.copies_owned -= 1;
      await book.save();

      return res.status(201).json(response(201, "created", loan));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  getAll: async (req, res) => {
    try {
      const loans = await Loan.findAll({
        include: [Book, Member, Fine],
      });

      return res.status(200).json(response(200, "success", loans));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  getById: async (req, res) => {
    try {
      const loan = await Loan.findByPk(req.params.id, {
        include: [Book, Member, Fine],
      });

      if (!loan) {
        return res.status(404).json({
          message: "Loan not found",
        });
      }

      return res.status(200).json(response(200, "success", loan));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  update: async (req, res) => {
    try {
      const { id } = req.params;
      const { return_date } = req.body;
      const loan = await Loan.findByPk(id, { include: Book });

      if (!loan) {
        return res
          .status(404)
          .json({ message: "Data peminjaman tidak ditemukan" });
      }
      if (return_date && !loan.return_date) {
        // A. Tambah stok buku kembali
        const book = await Book.findByPk(loan.book_id);
        if (book) {
          book.copies_owned += 1;
          await book.save();
        }
        const tanggalKembali = new Date(return_date.split("T")[0]);
        const tanggalTenggat = new Date(
          loan.due_date.toISOString().split("T")[0],
        );

        if (tanggalKembali > tanggalTenggat) {
          const selisihWaktu =
            tanggalKembali.getTime() - tanggalTenggat.getTime();
          const selisihHari = Math.ceil(selisihWaktu / (1000 * 3600 * 24));

          const TARIF_DENDA = 2000;
          const totalDenda = selisihHari * TARIF_DENDA;

          await Fine.create({
            loan_id: loan.id,
            fine_date: new Date(),
            fine_amount: totalDenda,
            fine_status: "Unpaid",
          });
        }
      }
      await Loan.update(req.body, {
        where: { id },
      });
      return res.status(200).json(response(200, "updatesd"));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
  delete: async (req, res) => {
    try {
      const { id } = req.params;
      const loan = await Loan.findByPk(id);

      if (!loan) {
        return res
          .status(404)
          .json({ message: "Data peminjaman tidak ditemukan" });
      }
      if (!loan.return_date) {
        const book = await Book.findByPk(loan.book_id);
        if (book) {
          book.copies_owned += 1;
          await book.save();
        }
      }
      await Loan.destroy({
        where: { id },
      });
      return res.status(200).json(response(200, "deleted", loans));
    } catch (error) {
      return res.status(500).json(response(500, "Server Error", error.message));
    }
  },
};
