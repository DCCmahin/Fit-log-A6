
'use client'

import { Iproduct, Iproductcontext } from "@/types/Product_type"

import { createContext, ReactNode, useContext, useState } from "react"

const ProductContext=createContext<Iproductcontext | undefined>(undefined)


export function Productprovider({children}:{children:ReactNode}){

    //ay 2 ta state use korchi tab change korar jonno
    const[todayplan,settodayplan]=useState<Iproduct[]>([])
    const[save,setsave]=useState<Iproduct[]>([])

    const value={todayplan,settodayplan,save,setsave}

    return(

        <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
    )
}


// coustome huck banabo jeno bar bar call na korte hoy
export function useProductcontext(){
    const context=useContext(ProductContext)
    if(!context){
     throw new Error('may be you have not wrapped info')
    }
    return context
}