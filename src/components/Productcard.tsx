// import { Iproduct } from '@/types/Product_type';
// import { Clock3, Flame, Star } from 'lucide-react';
// import Image from 'next/image';
// import React from 'react';

// const Product_card = ({product}:{product:Iproduct}) => {
//     return (
//          <div className="w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/10 bg-[#17181e] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/40">

//       {/* Workout Image */}
//       <div className="relative h-40 w-full">
//         <Image
//     src={product.image}
//     alt={product.name}
//     width={280}
//     height={160}
//     className="h-[160px] w-full rounded-lg object-cover"
// />
//       </div>

//       {/* Card Content */}
//       <div className="p-4">

//         {/* Muscle Groups */}
//         <div className="mb-3 flex flex-wrap gap-2">
//           {product.muscleGroups.slice(0, 2).map((muscle, index) => (
//             <span
//               key={index}
//               className="rounded-full bg-lime-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-black"
//             >
//               {muscle}
//             </span>
//           ))}
//         </div>

//         {/* Workout Name */}
//         <h2 className="mb-1 text-sm font-extrabold uppercase tracking-wide text-white">
//           {product.name}
//         </h2>

//         {/* Equipment */}
//         <p className="text-xs text-gray-400">
//           {product.equipment}
//         </p>

//         {/* Divider */}
//         <div className="my-4 border-t border-white/10" />

//         {/* Workout Information */}
//         <div className="flex items-center justify-between gap-2 text-xs text-gray-400">

//           {/* Duration */}
//           <div className="flex items-center gap-1.5">
//             <Clock3 size={14} />
//             <span>{product.duration} min</span>
//           </div>

//           {/* Calories */}
//           <div className="flex items-center gap-1.5">
//             <Flame size={14} />
//             <span>{product.caloriesBurned} kcal</span>
//           </div>

//           {/* Rating */}
//           <div className="flex items-center gap-1.5">
//             <Star size={14} />
//             <span>{product.rating}</span>
//           </div>

//         </div>
//       </div>
//     </div>
//     );
// };

// export default Product_card;



import { Iproduct } from '@/types/Product_type';
import { Clock3, Flame, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Product_card = ({ product }: { product: Iproduct }) => {
    return (
        // <div className="container mx-auto w-full overflow-hidden rounded-xl border border-white/10 bg-[#17181e] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/40">
         <Link
            href={`/product/${product.id}`}
            className="block w-full overflow-hidden rounded-xl border border-white/10 bg-[#17181e] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/40 cursor-pointer"
        >

            {/* Workout Image */}
            <div className="relative h-[180px] w-full">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={180}
                    className="h-full w-full object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
            </div>

            {/* Card Content */}
            <div className="p-4">

                {/* Muscle Groups */}
                <div className="mb-3 flex flex-wrap gap-2">
                    {product.muscleGroups.slice(0, 2).map((muscle, index) => (
                        <span
                            key={index}
                            className="rounded-full bg-lime-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-black"
                        >
                            {muscle}
                        </span>
                    ))}
                </div>

                {/* Workout Name */}
                <h2 className="mb-1 text-sm font-extrabold uppercase tracking-wide text-white">
                    {product.name}
                </h2>

                {/* Equipment */}
                <p className="text-xs text-gray-400">
                    {product.equipment}
                </p>

                {/* Divider */}
                <div className="my-4 border-t border-white/10" />

                {/* Workout Information */}
                <div className="flex items-center justify-between gap-2 text-xs text-gray-400">

                    <div className="flex items-center gap-1.5">
                        <Clock3 size={14} />
                        <span>{product.duration} min</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <Flame size={14} />
                        <span>{product.caloriesBurned} kcal</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <Star size={14} />
                        <span>{product.rating}</span>
                    </div>

                </div>
            </div>
            </Link>
       
    );
};

export default Product_card;
