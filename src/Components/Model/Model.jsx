import React from 'react';
import { RxDividerVertical } from 'react-icons/rx';
import { useState } from 'react';
import { toast } from 'react-toastify';

const Model = ({ model, cart, setCart }) => {
    const [isSubscribe, setIsSubscribe] = useState(false);

    const handleSubscription = () => {
      setIsSubscribe(true);
      
      const isFound = cart.find(item => item.id === model.id);
      if (isFound) {
        toast.error("Item already exist in cart")
        return;
      }

      setCart([...cart, model]);
      toast.success("Item added to cart")
    }

    return (<div className="card bg-base-100 w-96 shadow-sm">
        <div>
  <figure>
    <img className='h-60 w-60'
      src={model.image}
      alt={model.id} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {model.title}
    </h2>
                    <p>{model.description}</p>
                    <div className="text-xl font-semibold">Price:  ${ model.price}/month</div>
    
      <div className="mt-6">
                    <button 
                        onClick={handleSubscription}
                        className="btn bg-red-600 btn-block rounded text-white">{isSubscribe ? "Subscribed" : "Subscribe Now"}</button>   
      </div>
  </div>
</div>
        </div>
    );
};

export default Model;