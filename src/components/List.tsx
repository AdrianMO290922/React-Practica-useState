import React from "react";

export interface ProductProps{
    id:number;
    name: string;
    amount: number;
    price: number;
    description: string;
};

const List = ({name, amount, price, description}: ProductProps) => {

    
    return <div className="bg-white p-6 rounded shadow-md w-full max-w-sm mt-4">
            <ul>
                <li className="border-b border-gray-200 py-2">{name} - Cantidad: {amount} - Precio: ${price}</li>
            </ul>
        </div>
    
}
export default List;