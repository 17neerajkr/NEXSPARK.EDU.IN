import React from "react";

const CommitmentSection = () => {
  return (
    <>
      <section className="pt-32 px-6 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10">
          {/* Left: Text */}
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Our Commitment to Research<br />& Making an Impact
            </h1>
            <p className="text-lg mb-8 text-gray-700">
              Discovery Education is committed to facilitating deep and sustained learning with our research-based products and services. We regularly verify their efficacy across a variety of educational settings, programs, and contexts and ensure our K–12 solutions meet rigorous evidence-based standards defined in ESSA and are aligned to funding goals outlined in the <span className="font-semibold">CARES, CRSSA</span>, and American Rescue Plan legislation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-full flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 10.882l7.997-4.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 5-8-5V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                Request a Demo
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 21l-4.35-4.35m0 0a7.5 7.5 0 10-10.6-10.6 7.5 7.5 0 0010.6 10.6z" />
                </svg>
                Explore Research Studies
              </button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="lg:w-1/2">
            <img
              src="/images/screenshot.png"
              alt="Girl raising hand in class"
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
        </div>

        {/* Additional Section */}
        <div className="mt-24 max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-10 items-center mb-8">
            <img src="/images/icon1.png" alt="Research Icon" className="w-20 h-20" />
            <div className="h-1 w-12 bg-gray-300" />
            <img src="/images/icon2.png" alt="Graph Icon" className="w-20 h-20" />
            <div className="h-1 w-12 bg-gray-300" />
            <img src="/images/icon3.png" alt="Trophy Icon" className="w-20 h-20" />
          </div>
          <p className="text-lg text-gray-800 leading-relaxed">
            Discovery Education regularly conducts research, collects customer feedback, and performs market analysis to inform key decisions about product, curriculum design, and program development. Ongoing secondary research in cognitive science, primary efficacy and customer research, and design principles informs implementation, customer support enhancements, and the product roadmap to ensure optimal student and educator outcomes.
          </p>
        </div>
      </section>

      {/* Promo Banner Section */}
      <section className="bg-white">
        <div className="flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto px-6 py-16 gap-10">
          {/* Left: Guide Card Image */}
          <div className="w-full lg:w-1/2 max-w-md shadow-xl rounded-md overflow-hidden">
            <img
              src="/images/cte-guide-cover.png"
              alt="CTE Program Guide"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Right: Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Download Now: 5 Actions for Education Leaders on CTE Programs
            </h2>
            <p className="text-gray-600 mb-6">
              Establish a thriving Career & Technical Education program with our actionable guide.
            </p>
            <button className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold px-6 py-3 rounded-full transition duration-200">
              Download Your Free Guide
            </button>
          </div>
        </div>
      </section>

      {/* Evidence Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Image Left */}
          <div className="w-full lg:w-1/2">
            <img
              src="/images/laptop-udl.png"
              alt="Laptop with UDL"
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>

          {/* Text Right */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Teaching with Evidence,<br />Learning by Design
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Built upon the principles of Universal Design for Learning (UDL) and leading best practices,
              our products are designed to meet the needs of all learners. Features such as closed captioning,
              text-to-speech, Lexile levels, 180+ language translations through Google Translate, and Microsoft Immersive Reader
              make content accessible to diverse learners, including English language learners and students receiving
              special education services.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Discovery Education holds the <a href="#" className="text-blue-400 underline hover:text-blue-300">Learner Variability Certification</a> from <a href="#" className="text-blue-400 underline hover:text-blue-300">Digital Promise</a>, the global nonprofit working to shape the future of learning and advance education by bringing together solutions across research, practice, and technology. This certification recognizes a rigorous and comprehensive design approach with learner variability in mind.
            </p>
          </div>
        </div>
      </section>

      {/* Theory of Action Section */}
      <section className="py-20 px-6 md:px-16 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <img
            src="/images/theory-of-action.png"
            alt="Theory of Action Diagram"
            className="w-full max-w-2xl mx-auto mb-10 h-auto"
          />
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Our Theory of Action
          </h2>
          <p className="text-lg text-gray-800 mb-8 leading-relaxed">
            Our products are built upon a theory of action that supports designing for and implementing efficacious teaching and learning practices. Collectively, our theory of action describes the philosophical foundation underpinning our approach to teaching and learning.
          </p>
          <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-full">
            Read About Student Achievement
          </button>
        </div>
      </section>
            {/* Retain Educators & Social Follow Section */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
            Retain Your Best Educators and Overcome the Teacher Shortage
          </h2>
          <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-full mb-10">
            Download Your Free Guide
          </button>
          <br />
          <div className="rounded-xl overflow-hidden shadow-xl mb-16">
            <img
              src="/images/retain-educators-banner.png"
              alt="Retain Educators Banner"
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img
              src="/images/follow-edutopia-banner.png"
              alt="Follow Edutopia Social Icons"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

    </>
  );
};

export default CommitmentSection;