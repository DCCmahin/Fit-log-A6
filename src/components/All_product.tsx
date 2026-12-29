import { Iproduct } from '@/types/Product_type';
import React from 'react';
import Product_card from './Productcard';

const All_product = ({ products }: { products: Iproduct[] }) => {
    // console.log(products)
    return (
        // <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 container mx-auto'>
        //     {
        //         products.map(product=>(
        //            <Product_card key={product.id} product={product}/> 
        //         ))
        //     }
        // </div>


        <section className="mt-20 w-full bg-[#111216] px-4 py-8 sm:px-6 lg:px-8 container mx-auto">

            <div className="mx-auto max-w-6xl">
                       <h2 className='text-2xl font-bold' >THE LIBRARY</h2>
                    <p className='text-amber-100'>Twelve lifts covering every major muscle group.</p>

                <div className="grid grid-cols-1 gap-15 sm:grid-cols-2 lg:grid-cols-3 mt-6">
                  

                    {products.map(product => (
                        <Product_card
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
};

export default All_product;