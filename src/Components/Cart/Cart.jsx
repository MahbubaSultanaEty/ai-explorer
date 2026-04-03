import React from 'react'; 
import { MdDeleteOutline } from "react-icons/md";
import { toast } from 'react-toastify';

const Cart = ({ cart, setCart }) => {
    
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
    console.log(totalPrice);

    const handlePayment = () => {
        setCart([]);
        toast.success("Payment successfull")
    };

    const handleDelete = (item) => {
       const filteredCart = cart.filter(cartItem => cartItem.id !== item.id)
        console.log(filteredCart);
        setCart(filteredCart);
        toast.error("Item deleted from the cart")
        // setCart()
    }

    return (
        <div className='space-y-4 max-w-7xl mx-auto'>
            <h1 className='font-bold bg-black text-white p-2 border-red-500 border-4 text-2xl text-center skew-x-[-20deg]'>Your Cart</h1>
            <div>
                
                {
                    cart.length === 0 ? <div className='text-3xl font-bold text-center bg-red-100 py-30 rounded-lg text-zinc-400'> <h2>Your Cart is Empty</h2></div> :
                       (
                cart.map(cartItem => {
                    return  <div className='space-y-4 ' key={cartItem.id}>
                        <div className='flex justify-between pr-5 border my-2 bg-gray-200 rounded-xl'>
                            <div className='flex  gap-3 h-15 w-55 md:w-70 md:h-30 p-2  m-2 items-center'>
                                <img className='h-10 w-12 md:h-20 md:w-20 rounded' src={cartItem.image} alt={cartItem.title} />
                                <div >
                                    <p className='font-bold md:text-lg text-sm flex items-center gap-1'> {cartItem.title}</p>  
                                    <p className='badge badge-info font-semibold text-blue-700 text-xs md:text-sm'>{cartItem.status}</p>  
                                </div>    
                            </div>
                        
                            <div className='flex items-center'>
                                <p className='font-bold'>${ cartItem.price}/month</p>
                            </div>
                            <div className='flex items-center'>
                                <button
                                    onClick={()=> handleDelete(cartItem)}
                                    className='btn btn-ghost btn-error  '><MdDeleteOutline /></button></div>
                            
                        </div>
                        
                </div>
                })
            )
                }
            
            </div>
            <div>
                <div className='flex text-xl justify-evenly bg-black my-4 text-white p-2 gap-3 rounded-lg'>
                    <div>Total:  </div>
                    <span> $ { totalPrice}</span>
                </div>
                <button
                onClick={handlePayment}
                    className='btn w-full text-xl md:text-3xl text-white bg-red-500 rounded-lg'>Proceed To Checkout</button>
            </div>
        </div>

    );
};

export default Cart;