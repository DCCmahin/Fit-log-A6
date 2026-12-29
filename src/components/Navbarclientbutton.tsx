import { useProductcontext } from '@/context/Productcontext';
import Link from 'next/link';
import React from 'react';


const Navbarclientbutton = () => {
     const {todayplan,save}=useProductcontext()

    return (
        <div>
          
             <Link className='btn cursor-pointer' href={'/my_plan'}><button>plan({todayplan.length})</button></Link>
                <Link  className='btn cursor-pointer' href={'/my_plan'}><button>save({save.length})</button></Link>
        
        </div>
    );
};

export default Navbarclientbutton;