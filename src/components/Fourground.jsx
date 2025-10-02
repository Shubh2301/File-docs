import React, { useRef, useState } from 'react'
import { Card } from './Card'

export const Fourground = () => {

    const ref=useRef(null);
    
    const data=[
        {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            filesize:".9mb",
            close:true,
            tag:{isOpen:true,tagTitle:"Download Now",tagColor:"green"}
        },
        {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            filesize:".5mb",
            close:true,
            tag:{isOpen:true,tagTitle:"Download Now",tagColor:"sky"}
        },
        {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            filesize:".8mb",
            close:true,
            tag:{isOpen:true,tagTitle:"Download Now",tagColor:"green"}
        },
         {desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            filesize:".8mb",
            close:true,
            tag:{isOpen:true,tagTitle:"Download Now",tagColor:"sky"}
        }
    ];

    const[]=useState()
  return (
    <>
    <div ref={ref} className='fixed z-[3] top-0 left-0 w-full h-full flex gap-10 flex-wrap p-5'>
      {
        data.map((item,idx)=>{
            return <Card key={idx} data={item} reference={ref} />
        })
      }
    </div>
    </>
  )
}

