import React from 'react'
import PageTopBanner from '../../components/pagetop/PageTopBanner'
import programsData from '../../constants/programsData'
import ProgramsCard from '../../components/programs/ProgramsCard'

const Programs = () => {
    return (
        <div className='w-full min-h-screen flex-col space-y-16 pb-16'>

            {/* Page Top banner section */}
            <PageTopBanner pageTitle={"Programs"} />

            {/* Programs contents */}
            <div className="space-y-8 w-full md:px-16 sm:px-10 px-4">

                {/* Programs search and filter section */}
                <div className="w-full flex items-center gap-6">

                    {/* search section */}
                    <input type="text" placeholder='Search programs...' className="max-w-sm w-full rounded-lg px-3 h-12 bg-transparent focus:bg-sky-500/5 border border-neutral-300 focus:border-sky-500 outline-none ease-in-out duration-300" />

                    {/* Filter or sort section */}
                    <select className="max-w-sm w-fit rounded-lg px-3 h-12 bg-transparent focus:bg-sky-500/5 border border-neutral-300 focus:border-sky-500 outline-none ease-in-out duration-300">
                        <option value="all">All Categories</option>
                        <option value="web">Soft Skill</option>
                        <option value="data">Basic Programing</option>
                        <option value="mobile">Prompt Engineering</option>
                        <option value="design">AI Intelligance</option>
                    </select>
                </div>

                {/* Programs data */}
                <div className="w-full grid md:grid-cols-3 grid-cols-1 md:gap-x-10 md:gap-y-10 gap-x-5 gap-y-8">

                    {/* Display the data */}
                    {programsData.map((programs, index) => (
                        <ProgramsCard key={index} {...programs} />
                    ))}

                </div>

                {/* Load data */}
                <div className="w-full flex items-center justify-center">
                    <button className="w-fit border border-sky-800 text-sky-800 py-3 px-8 rounded-full font-semibold cursor-pointer ease-in-out duration-300">
                        Load More
                    </button>
                </div>


            </div>

        </div>
    )
}

export default Programs