import sequelize from "../config/sequelize.js";
import { DataTypes } from "sequelize";

const Livro = sequelize.define('Livro', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nomeAutor: {
    type: DataTypes.STRING,
    allowNull: true
  },
  nomeDaCapa: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  timestamps: true
});

export default Livro;
