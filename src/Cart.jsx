





import { ShoppingCart } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Cart = ({cartItems,setCartItems}) => {
    const [loading, setLoading] = useState(false);
  const handleCheckOut = () => {
  setLoading(true);

  setTimeout(() => {
    setCartItems([]);
    setLoading(false);
    toast('CheckOut done',{
        position:'bottom-right'
    })

  }, 2000); 
};
    return (
        <>
        {loading?(<div className='w-full h-96 flex justify-center items-center'>
           <span className="loading loading-spinner loading-xl"></span>
        </div>      ):
          

        
        <div className=' bg-base-100 border-2 border-[#F2F2F2] w-11/12 mx-auto p-12 grid grid-cols-1  gap-5 rounded-lg
        shadow-sm
         my-6' >
                
                <div className='flex justify-start'>
                      <h2 className='flex-1 justify-end text-left font-bold text-[24px]'>Your Cart</h2>
                </div>
           
            {cartItems.length > 0 ? (
                <ul className='w-full grid gap-5'>
                    {cartItems.map((item, index) => (
                        <li key={index} className='p-4 flex justify-between border-b border-gray-200 bg-[#F9FAFC] rounded-lg
                        shadow-sm'>
                          
                       <div className='flex gap-5 items-center'> 
                        <span className='bg-[#FFFF] p-4 w-fit rounded-full'>{item.icon}</span>

                           
                           <div className='grid gap-1'> 
                            <span className='font-semibold text-[20px]'> {item.name} </span>
                          <span className='font-medium text-[16px]'> ${item.price.toFixed(2)} </span>
                           </div>
            
                         </div>
                          <button onClick={() => 
                            {
                                setCartItems(cartItems.filter(cartItem => cartItem !== item))
                            toast.error(`${item.name} removed from cart!`, {
                                position: "bottom-right"
                            })
                           } }
                           className='btn btn-link btn-error'>Remove</button>
                        </li>
                    ))}
                  <div className='flex justify-between text-[20px] items-center justify-items-center'>
                      Total:
                      <span className='font-bold text-[24px]'>
                         ${cartItems.reduce((total, item) => total + item.price, 0)}
                      </span>
                  </div>
                    <button onClick={handleCheckOut} className='btn btn-primary bg-linear-to-r from-[#4F39F6] to-[#9514FA] rounded-full w-full'>Proceed to Checkout</button>
                </ul>
            ) : (
                <div className='grid gap-4 p-4 justify-items-center items-center'>
                    <ShoppingCart size={208} color="#7b7bde" strokeWidth={1.5} />
                    <p className='text-[#627382] text-[20px] font-medium text-center' >
                        Your cart is currently empty. <br /> Start adding items to your cart to see them here.</p>
                </div>
            )}
          
        </div>
}
        </>
    );
};

export default Cart;