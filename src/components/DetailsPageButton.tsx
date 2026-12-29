'use client'

import { useProductcontext } from '@/context/Productcontext';
import { Iproduct } from '@/types/Product_type';
import Link from 'next/link';
import React from 'react';
import toast from 'react-hot-toast';

const DetailsPageButton = ({product}:{product:Iproduct}) => {

     const {todayplan,settodayplan,save,setsave}=useProductcontext()
// 5 ta card er beshi dekhano jabe na tai ay condition
     const isPlanFull=todayplan.length>=5

    //  jodi age thei build hoye thake tahole ar build korbo na
    const alredytodyplan=todayplan.some(item=>item.id==product.id)
    const alredysave=save.some(item=>item.id==product.id)

    // button interactive
    const handeltodatPlan=()=>{
        if(alredytodyplan)
        {
            toast.error('alredy in todayplan')
            return
        }
        if(isPlanFull)
        {
            toast.error('alredy in Full')
            return
        }
        settodayplan(prev=>[...prev,product])
        toast.success('Add to todayplan')
        return
    }

    const handelSave=()=>{
        if(alredysave)
        {
            toast.error('alredy in save')
            return
        }
        setsave(prev=>[...prev,product])
        toast.success('Add to save')
    }


    return (
        <div>
             <div className="flex flex-col gap-4 pt-4 sm:flex-row">

                        <button
                        
                         disabled={alredytodyplan}
                         onClick={handeltodatPlan}
                            // href="/my_paln"
                            className="btn btn-warning flex-1 rounded-2xl  disabled:cursor-not-allowed disabled:pointer-events-auto"
                        >
                            Add to today plan
                        </button>

                        <button
                        disabled={alredysave}
                        onClick={handelSave}
                            // href="/my-plan"
                            className="btn btn-outline btn-warning flex-1 rounded-2xl disabled:cursor-not-allowed disabled:pointer-events-auto"
                        >
                           save for later
                        </button>

                    </div>
        </div>
    );
};

export default DetailsPageButton;