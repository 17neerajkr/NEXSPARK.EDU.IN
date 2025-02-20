import React, { useEffect } from 'react'
import Hero from './hero/Hero';
import Stats from './stats/Stats';
import Category from './category/Category';
import Programs from './programs/Programs';
import QuickAccess from './quickaccess/QuickAccess';
import Blog from './blog/Blog';

const Home = () => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className='space-y-16 w-full min-h-screen flex flex-col pb-16'>

            {/* Hero section */}
            <Hero />

            {/* Stats Section */}
            <div className="!-mt-16">
                <Stats />
            </div>

            {/* Category section */}
            <Category />

            {/* Programs section */}
            <Programs />

            {/* Quick Access Section */}
            <QuickAccess />

            {/* Blog Section */}
            <Blog />

        </div>
    )
}

export default Home