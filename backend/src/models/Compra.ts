import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import type { ItemCompra } from './ItemCompra';


export class Compra extends Model {
  declare id: number;
  declare total: string;
  declare createdAt: Date;
  declare itens?: ItemCompra[];
}

Compra.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  },
  { sequelize, tableName: 'compras', updatedAt: false }
);