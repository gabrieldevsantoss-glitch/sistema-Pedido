import Pedido from './Pedido.js';
import Produto from './Produto.js';


export const produtos = [];
export const pedidos = [];

const p1 =new Produto('coca', 5.0);
const p2  =new Produto('pepsi', 4.5);
const p3 =new Produto('suco', 3 ) 
const p4 =new Produto('fanta' , 4);
const p5 = new Produto('guarana',3.5);
const p6 = new Produto('agua' , 2.5);
produtos.push(p1, p2, p3, p4, p5, p6);

const ped1 = new Pedido(1);
ped1.adicionarItem(10, p1);
ped1.adicionarItem(4, p2);
ped1.adicionarItem(5, p5);
const ped2 = new Pedido(2);
ped2.adicionarItem(4, p3);
ped2.adicionarItem(1, p2);
ped2.adicionarItem(5, p4);

pedidos.push(ped1, ped2);