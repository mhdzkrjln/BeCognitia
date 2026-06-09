"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Fine extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Fine.belongsTo(models.Loan, {
        foreignKey: "loan_id",
      });
    }
  }
  Fine.init(
    {
      loan_id: DataTypes.INTEGER,
      fine_date: DataTypes.DATE,
      fine_amount: DataTypes.DECIMAL,
      fine_status: {
        type: DataTypes.ENUM("Paid", "Unpaid"),
        allowNull: false,
        defaultValue: "Unpaid",
      },
      paid_at: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Fine",
    },
  );
  return Fine;
};
