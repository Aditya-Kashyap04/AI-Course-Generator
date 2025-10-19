"use client"
import React from 'react'
import CourseBasicInfo from './_components/CourseBasicInfo';
import CourseDetail from './_components/CourseDetail';

function CourseLayout({params}) {
    const {user}=useUser();
    const [course,setCourse]= useState([]);
    useEffect(()=>{
        params && GetCourse();
    },[params, user])
    const GetCourse=async()=>{
        const result=await db.select().from(CourseList)    // select means select all the columns
        .where(and(eq(CourseLayout.courseId,params?.courseId),
        eq(CourseLayout?.createdBy,user?.primaryEmailAddress?.emailAddress)))
        setCourse(result[0]);
        console.log(result);
    }

    const GenerateChapterContent=()=>{
        const chapters= course?.courseOutput?.course?.chapters;
        chapters.forEach((chapter,index)=>{

        })
    }
  return (
    <div className='mt-10 px-7 md:px-20 lg:px-44'>
        <h2 className='font-bold text-center text-2xl'>Course Layout</h2>

        {/*BAsic info */}
            <CourseBasicInfo course={course}/>
        {/*course Detail*/}
            <CourseDetail course={course}/>
        {/*List of Lesson*/}

        <Button onClick={GenerateChapterContent}>Generate Course Content</Button>
    </div>
  )
}

export default CourseLayout