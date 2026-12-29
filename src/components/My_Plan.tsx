'use client'

import { useProductcontext } from '@/context/Productcontext';
import { X } from 'lucide-react';
import { Oswald } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

const My_Plan = () => {
    // custom huck banaichi dekhe direct disstructre korte partechi
    const {todayplan,settodayplan,save,setsave}=useProductcontext()

    // kon tab active thakbe seta set korar jonno state declerare korbo
    // ('todayplan') means initiall todayplan set thakbe
    const[active,setactive]=useState<'today'|'save'>('today')
    // console.log(active)
    const[sortBy,setsortBy]=useState<'duration'|'calories'|'rating'>('duration')
    const [orderedId, setorderdId] = useState<number[]>([])
    //    / active tab jodi today hoy tahile todatplan er proper data dekhabe or save er data dekhebe
    const currentList=active=='today'?todayplan:save
// akhn currentlist   e ja thajbe tar upr sort korbo
  const sortList=[...currentList].sort((a,b)=>{
    if(sortBy==='duration') return a.duration -b.duration
    if(sortBy==='calories') return a.caloriesBurned -b.caloriesBurned
    if(sortBy==='rating')return a.rating-b.rating
    return 0
  })

//   count part add divition minus etc
 const totalexcersies=currentList.length
 const totalminuts=currentList.reduce(
    (sum,item)=>sum+item.duration,0)
const totalcalories=currentList.reduce(
    (sum,item)=>sum+item.caloriesBurned,0)


    // remove part kaj
    const handelMarkerDone=(id:number)=>{
        if(!orderedId.includes(id))
        {
            // mane id ta jodi aage order kora na hoye thake 
            // tahole oder koro
            setorderdId((prev)=>[...prev,id])
            toast.success('Mark done successfull')
        }

    }

const handelRemove=(id:number)=>{
     if(active==='today'){
        settodayplan((prev)=>prev.filter(item=>item.id!=id))
        
     }
     else{
        setsave((prev)=>prev.filter(item=>item.id!=id))
     }
     toast.error('Remove')

}



  //sortlist e kono data na thakle 
  const renderTabcontiner=()=>{
    if(sortList.length==0)
    {
        return(
            <div className='mt-5'>
                 <div className='flex flex-col items-center bg-[#121317] px-4 pt-[22px] pb-[45px] text-center'>
                    <h2 className=' font-bold text-2xl'>
                        Nothing here yet
                    </h2>
                    <p className='mt-1.5 text-lg text-[#9a9ca3]'>
                        Browse the library and add a lift to get today moving.
                    </p>
                    <Link
                        href='/'
                        className='mt-8 rounded-full bg-[#c3f20f] px-9 py-3.5 text-lg font-semibold text-black shadow-lg shadow-[#c3f20f]/20 transition hover:brightness-110'
                    >
                        Go to workouts
                    </Link>
                </div>
            </div>
        )
    }



    // active list card
    return(
       <>
       {sortList.map((item)=>{
        const isOrdered=active=='today'&&orderedId.includes(item.id)

        return(
               <div
            key={item.id}
            className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-box border border-base-300 bg-base-200 transition-opacity duration-300 ${isOrdered ? 'opacity-50' : 'opacity-100'}`}
        >
            {/* Workout Information */}
            <div className="flex items-center gap-4">
                <Image
                    src={item.image}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="w-16 h-16 object-cover rounded-lg"
                />

                <div>
                    <h4 className="font-bold text-lg">
                        {item.name}
                    </h4>

                    <p className="text-sm opacity-70">
                        Duration: {item.duration} min •
                        Calories: {item.caloriesBurned} kcal •
                        Rating: ⭐ {item.rating}
                    </p>

                    <p className="text-sm opacity-70 mt-1">
                        Difficulty: {item.difficulty} •
                        Equipment: {item.equipment}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-2">
                        {item.muscleGroups.map((muscle, index) => (
                            <span
                                key={index}
                                className="badge badge-outline badge-sm"
                            >
                                {muscle}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 self-end sm:self-center">

                <Link
                    href={`/product/${item.id}`}
                    className="btn btn-info btn-outline btn-sm rounded-2xl"
                >
                    View Details
                </Link>
                  {active==='today' && (
                    <button
                    onClick={() => handelMarkerDone(item.id)}
                    disabled={isOrdered}
                    className="btn btn-warning btn-sm rounded-2xl "
                >
                   {isOrdered? 'Mark as Doned':'Mark as Done'}
                </button>

                  )}
                

                <button
                    onClick={() => handelRemove(item.id)}
                    className="btn btn-error btn-outline btn-sm"
                    title="Remove Workout"
                >
                    <X size={18} />
                </button>

            </div>
        </div>
             
        )

 })}
       </>
    )
  }



// main page design
    return (
        <div className='container mx-auto flex flex-col'>
            <div className="stats shadow">
                <div className="stat">
                    <div className="stat-figure text-secondary">

                        {/* <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="inline-block h-8 w-8 stroke-current"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            ></path>
                        </svg> */}

                    </div>
                    <div className="stat-title">Exercises</div>
                    <div className="stat-value">{totalexcersies}</div>
                    {/* <div className="stat-desc">Jan 1st - Feb 1st</div> */}
                </div>

                <div className="stat">
                    <div className="stat-figure text-secondary">

                        {/* <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="inline-block h-8 w-8 stroke-current"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                            ></path>
                        </svg> */}

                    </div>
                    <div className="stat-title">Minutes</div>
                    <div className="stat-value">{totalminuts}</div>
                    {/* <div className="stat-desc">↗︎ 400 (22%)</div> */}
                </div>

                <div className="stat">
                    <div className="stat-figure text-secondary">

                        {/* <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="inline-block h-8 w-8 stroke-current"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                            ></path>
                        </svg> */}

                    </div>
                    <div className="stat-title">Calories</div>
                    <div className="stat-value">{totalcalories}</div>
                    {/* <div className="stat-desc">↘︎ 90 (14%)</div> */}
                </div>
            </div>


            {/* tab */}
            {/* name of each tab group should be unique */}
            <div className="tabs tabs-box mt-5">
                <input 
                type="radio"
                 name="my_tabs_6" 
                 className="tab"
                 aria-label="Today Plan"
                 checked={active==='today'}
                 onChange={()=> setactive('today')}
                  />

                <div className="tab-content bg-base-100 border-base-300 p-6 ">
                   {renderTabcontiner ()}
                    </div>

                <input type="radio"
                 name="my_tabs_6"
                  className="tab"
                   aria-label="Save"
                   onChange={()=>setactive('save')}

                     />
                <div className="tab-content bg-base-100 border-base-300 p-6 ">
                  {renderTabcontiner ()}
                    </div>

               

                {/* sort */}
                <select 
                onChange={(e)=>setsortBy(e.target.value as 'duration'|'calories'|'rating')}

                defaultValue="sort"
                 className="select ms-auto"
                 >
                    <option disabled={true}>sort</option>
                    <option value='duration'>Duration</option>
                    <option value='calories'>Calories</option>
                    <option value='rating'>Rating</option>
                </select>
            </div>

        </div>
    );
};

export default My_Plan;