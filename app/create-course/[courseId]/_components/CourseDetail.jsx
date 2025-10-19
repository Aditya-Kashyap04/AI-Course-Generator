import React from 'react'

function CourseDetail({course}) {
  return (
    <div className='grid grid-cols-2 md:grid-cols-3'>
        <div>
            <h2>Skill Level</h2>
            <h2 className='font-medium text-lg'>{course?.level}</h2>
        </div>

    </div>
  )
}

export default CourseDetail