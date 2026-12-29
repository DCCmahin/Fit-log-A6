import Image from 'next/image';
import React from 'react';

const Hero_section = () => {
    return (
        <div className="hero bg-base-200 min-h-screen container mx-auto mt-10 rounded-2xl">
            <div className="hero-content flex-col lg:flex-row-reverse ">
                <Image src="/assets/banner.png"
                    alt="Fit Log logo"
                    width={550}
                    height={550}
                />
                <div>
                    <p className='text-yellow-300 font-semibold mb-6'>WORKOUT LIBRARY</p>
                    <h1 className="text-5xl font-bold">TRAIN WITH INTENT.LOG</h1>
                    <h1 className="text-5xl font-bold">EVERY SET.</h1>
                    <p className="py-6">
                        FitLog is a dark, no-nonsense gym companion: pick a lift,
                        lock it into today&apos;s plan, and watch the week&apos;s work add up.
                    </p>
                    <button className="btn btn-warning">BROWSER WORKOUTS</button>
                </div>
            </div>
        </div>
    );
};

export default Hero_section;