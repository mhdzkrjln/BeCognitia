"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Fines", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      loan_id: {
        type: Sequelize.INTEGER,
      },
      fine_date: {
        type: Sequelize.DATE,
      },
      fine_amount: {
        type: Sequelize.DECIMAL,
      },
      fine_status: {
        type: Sequelize.ENUM("Paid", "Unpaid"),
        allowNull: false,
        defaultValue: "Unpaid",
      },
      paid_at: {
        type: Sequelize.DATE,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
    await queryInterface.addConstraint("Fines", {
      fields: ["loan_id"],
      type: "foreign key",
      name: "fk_fines_loan_id",

      references: {
        table: "Loans",
        field: "id",
      },

      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    await queryInterface.addConstraint("Fines", {
      fields: ["loan_id"],
      type: "unique",
      name: "uq_fines_loan_id",
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Fines");
  },
};
