import React from 'react'; 
import { MdOutlineDelete } from "react-icons/md";

const Cart = ({cart}) => {
    return (
        <div className='space-y-4'>
        <div>
            {
                cart.map(cartItem => {
                    return  <div className='space-y-4 ' key={cartItem.id}>
                        <div className='flex justify-between pr-5 border my-2 bg-gray-200 rounded-xl'>
                            <div className='flex  gap-3 h-20 w-55 md:w-70 md:h-30 p-3  m-2 items-center'>
                                <img className='h-10 w-12 md:h-20 md:w-20 rounded' src={cartItem.image} alt={cartItem.title} />
                                <div >
                                    <p className='font-semibold md:text-lg text-sm flex items-center gap-1'> {cartItem.title}</p>  
                                    <p className='font-semibold text-blue-700 text-xs md:text-sm'>{cartItem.status}</p>  
                                </div>    
                            </div>
                        
                            <div className='flex items-center'>
                                <p className='font-bold'>${ cartItem.price}/month</p>
                            </div>
                        </div>
                        
                </div>
                })
            }
            </div>
            <div>
                <div className='flex text-xl justify-evenly bg-black my-4 text-white p-2 gap-3'>
                    <div>Total:  </div>
                        <span> 0 </span>
                    </div>
            </div>
        </div>

    );
};

export default Cart;