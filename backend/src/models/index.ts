import { Produto } from './Produto';
import { Compra } from './Compra';
import { ItemCompra } from './ItemCompra';

Compra.hasMany(ItemCompra, { foreignKey: 'compraId', as: 'itens' });
ItemCompra.belongsTo(Compra, { foreignKey: 'compraId' });

Produto.hasMany(ItemCompra, { foreignKey: 'produtoId' });
ItemCompra.belongsTo(Produto, { foreignKey: 'produtoId', as: 'produto' });

export { Produto, Compra, ItemCompra };