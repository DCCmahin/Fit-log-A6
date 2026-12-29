 export const getdata = async()=>{
    const res=await fetch('https://api.abcz.workers.dev/api/fitlog', { cache: 'force-cache'})
    const data=await res.json()
    return data 
}


export const  getsingleproduct= async(id:number)=>{
    const res=await fetch(`https://api.abcz.workers.dev/api/fitlog/${id}`)
    const data=await res.json()
    return data
    
}