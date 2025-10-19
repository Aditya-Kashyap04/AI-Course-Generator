import Image from 'next/image'
import React from 'react'

function CourseBasicInfo({course}) {
  return (
    <div className='p-10 border rounded-xl shadow-sm mt-10'>
        <div className='grid grid-cols-1 md:grid-cols-2'>
            <div>
                <h2 className='font-bold text-2xl'>{course?.courseOutput?.course?.name}</h2>
                <p className='text-sm text-gray-400 mt-3'>{course?.courseOutput?.course?.description}</p>
                <Button>Start</Button>
            </div>
            <div>
              <label htmlFor='upload-image' >   
                <Image src={'/creative.png'}width={300}height={300}
                className='w-full rounded-xl h-[250px] object-cover'/>
              </label>
                <input type='file' id='upload-image' className='opacity-0'/>
              
            </div>
        </div>
        
    </div>
  )
}

export default CourseBasicInfo