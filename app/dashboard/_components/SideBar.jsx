"use client"
import Image from 'next/image'
import React from 'react'
import { IoHome } from "react-icons/io5";
import { HiOutlineSquare3Stack3D } from "react-icons/hi2";
import { IoShieldCheckmark } from "react-icons/io5";
import { IoLogOutOutline } from "react-icons/io5";
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Progress } from "@/components/ui/progress"
function SideBar() {
    const Menu=[
        {
            id:1,
            name:'Home',
            icon:<IoHome />,
            path:'/dashboard'
        },
        {
            id:1,
            name:'Explore',
            icon:<HiOutlineSquare3Stack3D />,
            path:'/dashboard/explore'
        },
        {
            id:1,
            name:'upgrade',
            icon:<IoShieldCheckmark />,
            path:'/dashboard/upgrade'
        },
        {
            id:1,
            name:'Logout',
            icon:<IoLogOutOutline />,
            path:'/dashboard/logout'
        }
    ]
    const path=usePathname();
  return (
    <div className='fixed h-full md:w-64 p-5 shadow-md'>
        <Image src={'/logo.png'} width={160} height={100} alt='image'/>
        <hr className='my-5'/>

        <ul>
            {Menu.map((item,index)=>(
                <Link href={item.path}>   
                    <div className={`flex items-center gap-2 text-grey-600p-3 cursor-pointer hover:bg-gray-100 hover:text-black rounded-lg mb-2 ${item.path==path && 'bg-gray-100 text-black'}`}>
                    <div className='text-2xl'>{item.icon}</div>
                    <h2>{item.name}</h2>
                </div>
                </Link>
                
            ))}
        </ul>
        <div className='absolute bottom-10 w-[80%]'>
            <Progress value={33} />
            <h2 className='text-sm my-2'>3 Out of 5 course created</h2>
            <h2 className='text-xs text-gray-500'>Upgrade your plan for unlimited course generation</h2>
        </div>
    </div>
  )
}

export default SideBar