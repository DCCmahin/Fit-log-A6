// import { getsingleproduct } from '@/lib/api';
// import { ArrowLeft, Dumbbell } from 'lucide-react';
// import Image from 'next/image';
// import Link from 'next/link';
// import React from 'react';

// const Detaile_page = async({params}:{params:Promise<{id:string}>}) => {
//     const {id}=await params
//     const data=await getsingleproduct(id)
//     const product=data


//     if(!product){
//             return<>
//             <h2> No product Found</h2>
//             </>
//         }
//         console.log(product)



//     return (
//           <main className="min-h-screen bg-[#0B0D11] px-4 py-8 text-white sm:px-6 lg:px-8">
//             <div className="mx-auto max-w-6xl">

//                 {/* Back Button */}
//                 <Link
//                     href="/"
//                     className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-lime-400"
//                 >
//                     <ArrowLeft size={18} />
//                     Back to Workouts
//                 </Link>

//                 {/* Workout Details */}
//                 <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">

//                     {/* Left Side - Image */}
//                     <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#17181e]">
//                         <Image
//                             src={product.image}
//                             alt={product.name}
//                             className="h-[300px] w-full object-cover sm:h-[450px]"
//                         />
//                     </div>

//                     {/* Right Side - Information */}
//                     <div>
//                         {/* Muscle Groups */}
//                         <div className="mb-4 flex flex-wrap gap-2">
//                             {product.muscleGroups.map((muscle, index) => (
//                                 <span
//                                     key={index}
//                                     className="rounded-full bg-lime-400 px-3 py-1 text-xs font-bold uppercase text-black"
//                                 >
//                                     {muscle}
//                                 </span>
//                             ))}
//                         </div>

//                         {/* Title */}
//                         <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
//                             {product.name}
//                         </h1>

//                         {/* Rating */}
//                         <div className="mt-4 flex items-center gap-2 text-sm">
//                             <Star size={18} className="fill-yellow-400 text-yellow-400" />
//                             <span className="font-bold text-white">
//                                 {product.rating}
//                             </span>
//                             <span className="text-gray-500">Workout Rating</span>
//                         </div>

//                         {/* Description */}
//                         <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
//                             {product.description}
//                         </p>

//                         {/* Stats */}
//                         <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
//                             {stats.map((stat, index) => {
//                                 const Icon = stat.icon;

//                                 return (
//                                     <div
//                                         key={index}
//                                         className="rounded-xl border border-white/10 bg-[#17181e] p-4"
//                                     >
//                                         <Icon
//                                             size={20}
//                                             className="mb-3 text-lime-400"
//                                         />
//                                         <p className="text-xs text-gray-500">
//                                             {stat.label}
//                                         </p>
//                                         <p className="mt-1 text-sm font-bold text-white">
//                                             {stat.value}
//                                         </p>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Instructions */}
//                 <section className="mt-12 rounded-2xl border border-white/10 bg-[#17181e] p-5 sm:p-8">
//                     <div className="mb-6 flex items-center gap-3">
//                         <div className="rounded-lg bg-lime-400/10 p-2">
//                             <Dumbbell className="text-lime-400" size={22} />
//                         </div>

//                         <div>
//                             <h2 className="text-xl font-bold">
//                                 Workout Instructions
//                             </h2>
//                             <p className="mt-1 text-xs text-gray-500">
//                                 Follow these steps to perform the exercise.
//                             </p>
//                         </div>
//                     </div>

//                     <ol className="space-y-5">
//                         {product.instructions.map((step, index) => (
//                             <li key={index} className="flex gap-4">
//                                 <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime-400 text-sm font-bold text-black">
//                                     {index + 1}
//                                 </span>

//                                 <p className="pt-1 text-sm leading-7 text-gray-300">
//                                     {step}
//                                 </p>
//                             </li>
//                         ))}
//                     </ol>
//                 </section>

//                 {/* Footer */}
//                 <footer className="mt-12 border-t border-white/10 py-6 text-center">
//                     <p className="text-xs text-gray-500">
//                         © 2026 FitLog — Workout Library. Train hard, log honest.
//                     </p>
//                 </footer>

//             </div>
//         </main>


//     );
// };

// export default Detaile_page;




// import DetailsPageButton from '@/components/DetailsPageButton';
import DetailsPageButton from '@/components/DetailsPageButton';
import { getsingleproduct } from '@/lib/api';
// import { Iproduct } from '@/types/Product_type';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Product_details_page = async ({ params }: { params: Promise<{ id: number }>; }) => {
    const { id } = await params;

    const data = await getsingleproduct(id);
    console.log(data)
    // const product: Iproduct = data?.data ?? data;
    const product = data

    //     console.log(product);

    // condition part
    if (!product) {
        return (
            <>
                <h2>No Workout Found</h2>
            </>
        );
    }

    return (

        <div className="container mx-auto px-4 py-10">

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

                {/* Workout Image */}
                <div className="flex items-center justify-center rounded-2xl bg-base-200 p-8">
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={500}
                        height={500}
                        className="max-h-[450px] w-full rounded-xl object-cover"
                    />
                </div>

                {/* Workout Information */}
                <div className="space-y-5">

                    <div>
                        {/* Muscle Groups */}
                        <div className="mb-3 flex flex-wrap gap-2">
                            {product.muscleGroups.map((muscle: string) => (
                                <span
                                    key={muscle}
                                    className="badge badge-outline"
                                >
                                    {muscle}
                                </span>
                            ))}

                            <span className="badge badge-primary">
                                {product.difficulty}
                            </span>
                        </div>

                        {/* Workout Name */}
                        <h1 className="text-3xl font-bold md:text-4xl">
                            {product.name}
                        </h1>

                        <p className="mt-2 text-base-content/60">
                            {product.equipment}
                        </p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-3">
                        <span className="text-xl text-warning">
                            ★★★★★
                        </span>
                        <span>{product.rating}/5</span>
                    </div>

                    {/* Description */}
                    <p className="leading-relaxed text-base-content/70">
                        {product.description}
                    </p>

                    {/* Workout Specifications */}
                    <div className="grid grid-cols-2 gap-4">

                        <div className="rounded-xl bg-base-200 p-4">
                            <p className="text-sm opacity-60">Duration</p>
                            <h3 className="font-semibold">
                                {product.duration} Minutes
                            </h3>
                        </div>

                        <div className="rounded-xl bg-base-200 p-4">
                            <p className="text-sm opacity-60">Calories Burned</p>
                            <h3 className="font-semibold">
                                {product.caloriesBurned} kcal
                            </h3>
                        </div>

                        <div className="rounded-xl bg-base-200 p-4">
                            <p className="text-sm opacity-60">Sets</p>
                            <h3 className="font-semibold">
                                {product.sets}
                            </h3>
                        </div>

                        <div className="rounded-xl bg-base-200 p-4">
                            <p className="text-sm opacity-60">Reps</p>
                            <h3 className="font-semibold">
                                {product.reps}
                            </h3>
                        </div>

                    </div>

                    <div className="mt-16">

                        <h2 className="mb-5 text-2xl font-bold">
                            Workout Instructions
                        </h2>

                        <div className="rounded-2xl bg-base-200 p-6">
                            <ol className="space-y-4">
                                {product.instructions.map(
                                    (step: string, index: number) => (
                                        <li key={index} className="flex gap-3">
                                            <span className="badge badge-primary badge-lg">
                                                {index + 1}
                                            </span>

                                            <p>{step}</p>
                                        </li>
                                    )
                                )}
                            </ol>
                        </div>

                    </div>

                    {/* Action Buttons
                    <DetailsPageButton product={product} /> */}
                    <DetailsPageButton product={product} />

                </div>

            </div>

            {/* Workout Instructions */}


        </div>
    );
};

export default Product_details_page;
