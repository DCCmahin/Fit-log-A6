// 'use client'

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import React, { ReactNode } from 'react';

// const Navlinks = ({href,children}:{href:string;children:ReactNode}) => {

//     const pathName=usePathname()
//     const iaActive = href=='/'?pathName=='/':pathName.startsWith(href)
//     return (
  
//         <Link href={href} className={`${ iaActive? 'text-warning':" "} font-medium`}>
//         {children}
//         </Link>
//     );
// };

// export default Navlinks;


'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { ReactNode, Suspense } from 'react';

const NavlinksContent = ({ href, children }: { href: string; children: ReactNode }) => {

    const pathName = usePathname()
    const iaActive = href == '/' ? pathName == '/' : pathName.startsWith(href)

    return (
        <Link href={href} className={`${iaActive ? 'text-warning' : " "} font-medium`}>
            {children}
        </Link>
    );
};

const Navlinks = ({ href, children }: { href: string; children: ReactNode }) => {
    return (
        <Suspense fallback={<span>{children}</span>}>
            <NavlinksContent href={href}>
                {children}
            </NavlinksContent>
        </Suspense>
    )
};

export default Navlinks;




