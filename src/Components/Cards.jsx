




import { Check } from 'lucide-react';
import React, { useState } from 'react';

const Cards = () => {
    const[cards, setCards] = React.useState([]);

    React.useEffect(() => {
fetch('cards.json').then(res => res.json())
.then(data => setCards(data))
    }, []);

const [selected,setSelected]=useState(1);
const selectCard=(index)=>{
    setSelected(index)
}
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 relative mt-4 p-5 w-11/12 mx-auto'>
            {cards.map((card, index) => (
                <div key={index}
                onClick={()=>{
selectCard(index)
                }}
                 className={`p-3 shadow-lg border-gray-200 border relative rounded-xl cursor-pointer transition-all duration-300
        ${selected === index 
          ? "bg-linear-to-r   from-[#9514FA] to-[#4F39F6] text-white scale-107 shadow-2xl" 
          : "bg-base-100 hover:-translate-y-2 hover:shadow-2xl"}
        `}>
            
            {(card.tagType==="popular") ? 
                <div className={`absolute -top-4 left-30
                    lg:left-31 mx-auto
                rounded-full py-2 w-fit px-4 font-medium mb-3 bg-[#FEF3C6] text-[#BB4D00] text-[14px]`}>
                    {card.tag}
                </div>:<div></div>
            }
                   <div className='card-body grid gap-4 text-left'>
                     <h3 className='card-title font-bold'>{card.name}</h3>
                    <p className={`text-[16px] ${ (selected==index) ? 'text-white' : 'text-[#627382]' }`}>{card.description}</p>
                    <p className='font-bold text-[40px]'>${card.price}
                        <span 
                        className={`text-[20px]  font-regular ${ (selected==index) ? 'text-white' : 'text-[#627382]' }`}
                       >/{card.period}</span>
                    </p>
                      <ul className={` ${ (selected==index) ? 'text-white' : 'text-[#627382]' } `}>
                                {card.features.map((feature, index) => (
                                    <li className={`flex gap-2 text-[16px]`} key={index}>
                                     
                                        <Check color="#14e12c" strokeWidth={2.75} />{feature}
                                    </li>
                                ))}
                            </ul> 
                           <div className={ 
                            ` btn btn-primary w-full rounded-full
                            ${(selected===index)?'bg-white text-transparent bg-':'bg-linear-to-r   from-[#9514FA] to-[#4F39F6]'}`
                           }>
                             <button className={` w-full
                            ${(selected===index)?'bg-linear-to-r   from-[#9514FA] to-[#4F39F6] bg-clip-text text-transparent ':'text-white'}`}>{card.buttonText}</button>
                           </div>
                   </div>
                </div>
            ))}
        </div>
    );
};

export default Cards;