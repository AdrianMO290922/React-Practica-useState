import { useState } from 'react'
import Forms from './components/Forms'
import List, {type ProductProps } from './components/List'


const Products: ProductProps[] =[
  {id:1, name:'Producto 1', amount:10, price:100, description:'Descripción del producto 1'},
  {id:2, name:'Producto 2', amount:20, price:200, description:'Descripción del producto 2'},
  {id:3, name:'Producto 3', amount:30, price:300, description:'Descripción del producto 3'},
]
//const filteredProducts = Products.filter(product => product.amount > 15);



function App() {
  const [ProductsState, setProductsState] = useState(Products);
  const addProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();//Evita que se recargue la pagina al subir el forms
    const target = e.target as typeof e.target & {
      productName: { value: string };
      amount: { value: number };
      price: { value: number };
      description: { value: string };
    };
    const newProduct: ProductProps = {
      id: ProductsState.length + 1,
      name: target.productName.value,
      amount: Number(target.amount.value),
      price: Number(target.price.value),
      description: target.description.value,
    };
    setProductsState([...ProductsState, newProduct]);
    e.currentTarget.reset();
  }
  return (
  <div className='bg-pink-300 flex flex-col items-center justify-center min-h-screen'>
    <div className='flex flex-row gap-8 mb-5'>
      <div className='flex flex-col items-center border border-b-fuchsia-700 p-5 rounded-lg bg-white'>
        <h1 className='text-4xl font-bold'>Formulario para agregar productos</h1>
       <form onSubmit={addProduct} className='bg-white p-6 rounded shadow-md w-full max-w-sm mt-4'>
      <div className='mb-4'>
        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='productName'>
          Nombre del Producto
        </label>
        <input className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='productName' type='text' placeholder='Nombre del producto' />
      </div>
      <div className='mb-4'>
        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='price'>
          Cantidad
        </label>
        <input className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='amount' type='number' placeholder='Cantidad de productos' />
      </div>
      <div className='mb-4'>
        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='price'>
          Precio
        </label>
        <input className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='price' type='number' placeholder='Precio' />
      </div>
      <div className='mb-4'>
        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='description'>
          Descripción
        </label>
        <textarea className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='description' placeholder='Descripción del producto'></textarea>
      </div>
      <button  className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline' type='submit'>
        Agregar Producto
      </button>
    </form>
      </div>
      <div className='flex flex-col items-center border border-b-fuchsia-700 p-5 rounded-lg bg-white'>
        <h1 className='text-4xl font-bold'>Lista de productos</h1>
          {ProductsState.map(product => (
            <List key={product.id} {...product} />
          ))}
      </div>
      
    </div>
    
    
  </div>
  
  )
}

export default App
