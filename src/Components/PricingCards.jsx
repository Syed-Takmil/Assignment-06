import { Check } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const PricingCards = () => {
    const [cards, setCards] = useState([]);

    useEffect(() => {
        fetch('plans.json')
            .then(res => res.json())
            .then(data => setCards(data))
    }, []);

    return (
        <div className='grid grid-cols-3 gap-3 m-3 p-4'>
            {cards.map(card => {
                let tagColor = 'bg-gray-200'; 
                if (card.tag === 'Popular') {
                    tagColor = 'bg-purple-300';
                } else if (card.tag === 'Best Seller') {
                    tagColor = 'bg-green-300';
                } else if (card.tag === 'New') {
                    tagColor = 'bg-blue-300';
                }

                // 2. Return the JSX
                return (
                    <div key={card.id} className="card bg-base-200 shadow-xl">
                        <div className="card-body">
                            <div className='flex items-center justify-between'>
                                <p className='rounded-full max-w-fit btn btn-lg p-3'>{card.icon}</p>
                                
                                {/* 3. Use the variable here using template literals */}
                                <h2 className={`rounded-full p-3 ${tagColor}`}>{card.tag}</h2>
                            </div>
                            
                            <h2 className="card-title">{card.name}</h2>
                            <p>{card.description}</p>
                            <p className="text-3xl font-bold">${card.price.toFixed(2)}/{card.period}</p>
                            
                            <ul>
                                {card.features.map((feature, index) => (
                                    <li className='flex gap-2' key={index}>
                                        <Check size={28} color="#73c035" /> {feature}
                                    </li>
                                ))}
                            </ul>
                            <button className="btn btn-primary w-full rounded-full">Buy Now</button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default PricingCards;
