"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Books", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      title: {
        type: Sequelize.STRING,
      },
      category: {
        type: Sequelize.STRING,
      },
      publisher: {
        type: Sequelize.STRING,
      },
      publish_year: {
        type: Sequelize.DATEONLY,
      },
      copies_owned: {
        type: Sequelize.INTEGER,
      },
      img_url: {
        type: Sequelize.STRING,
      },
      author_id: {
        type: Sequelize.INTEGER,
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
    await queryInterface.addConstraint("Books", {
      fields: ["author_id"],
      type: "foreign key",
      name: "fk_books_author_id",

      references: {
        table: "Authors",
        field: "id",
      },

      onDelete: "RESTRICT",
      onUpdate: "CASCADE",
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Books");
  },
};
