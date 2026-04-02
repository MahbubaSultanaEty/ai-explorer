import React, { use} from 'react';
import Model from '../Model/Model';


const Models = ({ modelPromise, cart, setCart }) => {
    console.log(modelPromise);

   
    const models = use(modelPromise);
    console.log(models);
    return (
        <div className='py-10 '>
            <h2 className='text-2xl md:text-4xl font-bold text-center'>Choose Your AI Package</h2>
            <p className='text-sm md:text-base font-semibold text-center'>Upgrade your workflow with the power of AI with the right package</p>

            <div className="min-h-screen flex items-center mt-10">
             <div className="w-full max-w-7xl mx-auto px-4">
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 place-items-center py-3'>
                {
                   models.map(model => <Model cart={cart}
                                setCart={setCart}                              
                                model={model}                               
                   key={model.id}></Model>)
                }
                </div>
              </div>
                </div>
        </div>
    );
};

export default Models;