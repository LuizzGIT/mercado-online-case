import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Compra extends Model {
  declare id: number;
  declare total: string;
  declare createdAt: Date;
}

Compra.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  },
  { sequelize, tableName: 'compras', updatedAt: false }
);