import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Produto extends Model {
  declare id: number;
  declare nome: string;
  declare preco: string;
  declare estoque: number;
}

Produto.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    preco: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    estoque: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 },
    },
  },
  { sequelize, tableName: 'produtos' }
);