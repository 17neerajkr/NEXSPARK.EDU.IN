import React from 'react'
import { FaAnglesRight } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import programsData from '../../../constants/programsData'
import ProgramsCard from '../../../components/programs/ProgramsCard'

const Programs = () => {
    return (
        <div className='w-full md:px-16 sm:px-10 px-4 space-y-8'>
            {/* Top Section */}
            <div className="w-full flex items-center justify-between">
                <h2 className="text-2xl font-bold text-neutral-800 color-red">
                    Featured programs 
                    
                </h2>

                <div className="flex items-center gap-4">
                    <Link to="/category" className='flex items-center gap-2 text-sm font-semibold text-neutral-800 hover:text-sky-800 cursor-pointer ease-in-out duration-300'>
                        View All <FaAnglesRight />
                    </Link>
                </div>
            </div>

            {/* Programs section */}
            <div className="w-full grid md:grid-cols-3 grid-cols-1 md:gap-10 gap-5">

                {/* Display the data */}
                {programsData.map((programs, index) => (
                    <ProgramsCard key={index} {...programs} />
                ))}

            </div>

        </div>
    )
}

export default Programs