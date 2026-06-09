"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Loan extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Loan.belongsTo(models.Book, {
        foreignKey: "book_id",
      });

      Loan.belongsTo(models.Member, {
        foreignKey: "member_id",
      });

      Loan.hasOne(models.Fine, {
        foreignKey: "loan_id",
      });
    }
  }
  Loan.init(
    {
      book_id: DataTypes.INTEGER,
      member_id: DataTypes.INTEGER,
      loan_date: DataTypes.DATE,
      return_date: DataTypes.DATE,
      due_date: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Loan",
    },
  );
  return Loan;
};
