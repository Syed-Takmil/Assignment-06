



import { Check } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { ShoppingCart } from 'lucide-react';

const PricingCards = ({ cartItems, setCartItems }) => {
    const [cards, setCards] = useState([]);
const addItem=(item)=>{
 
  if(!cartItems.includes(item)){
    setCartItems([...cartItems,item])
 toast.success(`${item.name} added to cart!`, {
  position: "bottom-right"

  })
  }
}
    useEffect(() => {
        fetch('plans.json')
            .then(res => res.json())
            .then(data => setCards(data))
    }, []);

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7  p-5 w-11/12 mx-auto'>
            {cards.map(card => {
                let tagColor ; 
                if (card.tag === 'Popular') {
                    tagColor = 'bg-indigo-100 text-purple-600';
                } else if (card.tag === 'Best Seller') {
                    tagColor = 'bg-amber-100 text-amber-600';
                } else if (card.tag === 'New') {
                    tagColor = 'bg-green-200 text-green-600 ';
                }

        
                return (
                    <div key={card.id} className="card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl p-2  bg-base-100 shadow-lg border border-gray-200">
                        <div className="card-body grid gap-3 ">
                            <div className='flex items-center justify-between'>
                                <p className='rounded-full max-w-fit btn btn-lg p-3'>{card.icon}</p>
                                
                               
                                <h2 className={`rounded-full py-3 w-fit px-4 ${tagColor}`}>{card.tag}</h2>
                            </div>
                            
                            <h2 className="card-title">{card.name}</h2>
                            <p>{card.description}</p>
                            <p className="text-3xl font-bold">${card.price.toFixed(2)} <span className='text-gray-400 font-medium'>/{card.period}</span>
                            </p>
                            
                            <ul>
                                {card.features.map((feature, index) => (
                                    <li className='flex gap-2' key={index}>
                                        <Check size={28} color="#73c035" /> {feature}
                                    </li>
                                ))}
                            </ul>
                            <button
                            onClick={()=>
                                addItem(card)
                            } className="btn btn-primary w-full rounded-full
                            bg-linear-to-r   from-[#9514FA] to-[#4F39F6]">{(cartItems.find(item => item.id === card.id) ? <div className='flex gap-2 justify-center
                            items-center'>Added to Cart
                                <ShoppingCart size={20} color="#fff" strokeWidth={2.5} />
                            </div> :
                             'Buy Now')}</button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default PricingCards;
