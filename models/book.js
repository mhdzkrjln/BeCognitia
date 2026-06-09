"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Book extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Book.belongsTo(models.Author, {
        foreignKey: "author_id",
      });

      Book.hasMany(models.Loan, {
        foreignKey: "book_id",
      });
    }
  }
  Book.init(
    {
      title: DataTypes.STRING,
      category: DataTypes.STRING,
      publisher: DataTypes.STRING,
      publish_year: {
        type: DataTypes.DATEONLY
      },
      copies_owned: DataTypes.INTEGER,
      img_url: {
        type: DataTypes.STRING,
        get(){
          let imageName = this.getDataValue('img_url');
          return `http://localhost:3000/uploads/${imageName}`;
        }
      },
      author_id: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Book",
    },
  );
  return Book;
};
