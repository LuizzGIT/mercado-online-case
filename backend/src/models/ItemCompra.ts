import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import type { Produto } from './Produto';

export class ItemCompra extends Model {
  declare id: number;
  declare compraId: number;
  declare produtoId: number;
  declare quantidade: number;
  declare precoUnitario: string;
  declare produto?: Produto;
}

ItemCompra.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    compraId: { type: DataTypes.INTEGER, allowNull: false },
    produtoId: { type: DataTypes.INTEGER, allowNull: false },
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    precoUnitario: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  },
  { sequelize, tableName: 'itens_compra', timestamps: false }
);