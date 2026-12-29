import My_Plan from '@/components/My_Plan';
import React from 'react';

const myplanpage = () => {
    return (
        <div className='container mx-auto mt-10'>
            <h2 className='text-3xl font-bold'>MY PLAN</h2>
            <p className='mt-3'>Cap of five lifts for today. Finish them, then load more.</p>

            <My_Plan/>
        </div>
    );
};

export default myplanpage;