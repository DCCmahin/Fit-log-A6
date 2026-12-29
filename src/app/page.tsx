import All_product from "@/components/All_product";
import Hero_section from "@/components/Hero";
import { getdata } from "@/lib/api";
import { Iproduct } from "@/types/Product_type";


export default async function Home() {
 const data=await getdata()
//  console.log(data)
  const products:Iproduct[]=data

  return (
   <div>
       <Hero_section/>
       <All_product products={products}/>
   </div>
  );
}
