import React from 'react';

const partners = [
  {
    name: "TATA ClassEdge",
    image: "https://i.imgur.com/4sSLo2K.png",
  },
  {
    name: "E-DAC",
    image: "https://i.imgur.com/1AfMYpZ.png",
  },
  {
    name: "Goyal Brothers Prakashan",
    image: "https://i.imgur.com/8auQKzR.png",
  },
  {
    name: "AWS InCommunities",
    image: "https://i.imgur.com/2HZRa6g.png",
  },
  {
    name: "American India Foundation",
    image: "https://i.imgur.com/W3Zc1se.png",
  },
  {
    name: "Learning Links Foundation",
    image: "https://i.imgur.com/tVLHOAQ.png",
  },
];

const TeamPage = () => {
  return (
    <div className="bg-[#f3fdfc] relative overflow-hidden">
      {/* SECTION 1: Team Intro */}
      <section className="relative z-10 py-16 px-6 md:px-20">
        <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
          <div className="absolute -top-10 -left-20 w-[200%] h-[150%] bg-[#fffbe6] opacity-60 rotate-12 rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
            <br />
          <span className="bg-teal-400 text-white text-sm font-medium px-4 py-1 rounded-sm inline-block mb-4 tracking-wider">
            OUR TEAM
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-sky-900 leading-tight">
            MEET THE TEAM WORKING TO <br /> CLOSE THE STUDENT GAP IN TECH
          </h1>

          <p className="mt-8 text-teal-600 font-semibold text-lg">
            Want to Join Our Team?{' '}
            <a
              href="/careers"
              className="underline hover:text-teal-800 transition-all duration-200"
            >
              View Careers →
            </a>
          </p>
        </div>
      </section>

      {/* SECTION 2: Education Highlight */}
      <section className="bg-white relative z-20 px-6 py-20 flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-sky-500">
          Upgrading Education with Forward-Thinking Initiatives
        </h2>

        <div className="w-20 h-1 bg-yellow-400 mt-4 mb-6"></div>

        <p className="max-w-4xl text-lg md:text-xl text-neutral-800">
          STEMpedia has tailored its products, curricula, and services to meet the needs of the general public through its innovative initiatives in{' '}
          <strong>schools, government, corporate social responsibility, and impact programs</strong>. These programs are designed to achieve desired outcomes and adhere to the educational standards established by modern policies around the world.
        </p>
      </section>

      {/* SECTION 3: Empowering Kids */}
      <section className="bg-sky-500 text-white px-6 py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold">
          Empowering Kids with the Right Future Skills
        </h2>
        <div className="w-20 h-1 bg-yellow-400 mx-auto mt-4 mb-6"></div>
        <p className="text-lg md:text-xl max-w-4xl mx-auto text-white mb-12">
          With the hands-on approach to AI, Coding, Robotics, and STEM, we cultivate a generation of innovators by providing the 21st-century skills to unleash the true potential of young minds.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-center items-stretch">
          {[
            {
              img: "https://i.ibb.co/jTLQ4dS/code.png",
              title: "Coding - Graphical & Python",
            },
            {
              img: "https://i.ibb.co/s9Q2jHt/ai.png",
              title: "Artificial Intelligence",
            },
            {
              img: "https://i.ibb.co/1RKXmk4/ml.png",
              title: "Machine Learning",
            },
            {
              img: "https://i.ibb.co/3F44KHd/robotics.png",
              title: "Robotics",
            },
          ].map((item, index) => (
            <div key={index} className="bg-white text-black rounded-xl overflow-hidden shadow-md p-4 flex flex-col items-center">
              <img src={item.img} alt={item.title} className="rounded mb-4" />
              <p className="font-medium text-center">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: Atal Tinkering Lab */}
      <section className="bg-white px-6 py-20 flex flex-col md:flex-row items-center gap-10 max-w-7xl mx-auto">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-extrabold text-sky-500 mb-2">
            Atal Tinkering Lab in Schools
          </h2>
          <div className="w-20 h-1 bg-yellow-400 mb-4"></div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            500+ Atal Tinkering Labs Established
          </h3>
          <p className="text-gray-700 text-lg">
            STEMpedia offers comprehensive <strong>end-to-end assistance in establishing and running</strong> Atal Tinkering Lab in schools, providing students with a stimulating environment for exploring and mastering STEM, tinkering, the Internet of Things, and entrepreneurship.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="#"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
            >
              Watch Video
            </a>
            <a
              href="#"
              className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
            >
              Explore More
            </a>
          </div>
        </div>

        <div className="md:w-1/2">
          <img
            src="https://i.imgur.com/3zZQ6Dd.png" // You can replace this with your uploaded image URL
            alt="Atal Tinkering Lab"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>



{/* SECTION: Awards and Recognitions */}
<section className="bg-white px-6 py-20 max-w-7xl mx-auto text-center">
  <h2 className="text-3xl md:text-4xl font-extrabold text-sky-500 mb-2">
    Awards and Recognitions
  </h2>
  <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
  <p className="text-gray-700 text-lg mb-10">
    Leading the Way, our impact is recognized globally with Prestigious Awards and Accolades.
  </p>

  <div className="flex flex-row gap-6 overflow-x-auto pb-4">
    {/* Card 1 */}
    <div className="min-w-[250px] bg-white rounded-xl shadow-md p-4 flex flex-col items-center justify-center">
      <img src="https://i.imgur.com/pFVblXz.png" alt="GESA Awards" className="h-24 object-contain mb-4" />
      <h3 className="text-md font-semibold text-gray-800 text-center">
        GES Awards at Bett Event for Emerging Markets
      </h3>
    </div>

    {/* Card 2 */}
    <div className="min-w-[250px] bg-white rounded-xl shadow-md p-4 flex flex-col items-center justify-center">
      <img src="https://i.imgur.com/BuKP1Ql.png" alt="NASSCOM AI Awards" className="h-24 object-contain mb-4" />
      <h3 className="text-md font-semibold text-gray-800 text-center">
        NASSCOM AI Gamechangers Awards
      </h3>
    </div>

    {/* Card 3 */}
    <div className="min-w-[250px] bg-white rounded-xl shadow-md p-4 flex flex-col items-center justify-center">
      <img src="https://i.imgur.com/NEMg6Md.png" alt="Meta GUSEC" className="h-24 object-contain mb-4" />
      <h3 className="text-md font-semibold text-gray-800 text-center">
        XR Startup Program Among Top 4 Startups
      </h3>
    </div>

    {/* Card 4 */}
    <div className="min-w-[250px] bg-white rounded-xl shadow-md p-4 flex flex-col items-center justify-center">
      <img src="https://i.imgur.com/tR8zQ2J.png" alt="GESS Award" className="h-24 object-contain mb-4" />
      <h3 className="text-md font-semibold text-gray-800 text-center">
        Best Free Educational Software
      </h3>
    </div>
  </div>
</section>






















      {/* SECTION 4: Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What People Say</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                img: "https://i.imgur.com/JV0GDLd.png",
                name: "Laura Reasoner Jones",
                role: "Technology Specialist, Fairfax County Public Schools, USA",
                quote: "“Learning Coding, AI, and Robotics in this 21st century is very important for kids. Learning Coding…”",
              },
              {
                img: "https://i.imgur.com/oJ9mYbG.png",
                name: "Mr. Naveen Kumar",
                role: "Director, SVV Public School, Tiruchirappalli",
                quote: "“In this 21st-century digital era, STEMpedia plays an essential role by providing hardware, software…”",
              },
              {
                img: "https://i.imgur.com/DvmN8Hx.png",
                name: "Ahmed Doud",
                role: "Founding Partner, IoT KIDS, Iraq",
                quote: "“After 4 years of collaboration with STEMpedia, we can confidently say that they have been incredibly supportive…”",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center">
                <img src={testimonial.img} alt={testimonial.name} className="mx-auto w-24 h-24 rounded-full object-cover mb-4" />
                <h3 className="text-xl font-semibold">{testimonial.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{testimonial.role}</p>
                <p className="italic text-gray-700">{testimonial.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Partnerships */}
      <section className="bg-white py-20 px-4 md:px-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-sky-500 mb-4">
            Harness the Power of Partnership: Together We Can Achieve More!
          </h2>

          <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>

          <p className="text-lg text-gray-700 font-medium mb-10">
            We strongly believe that working together is the key to success, and so we are actively collaborating with{" "}
            <strong className="font-bold">
              educational service providers, non-governmental organizations, schools, government agencies, maker spaces, teachers, and education specialists.
            </strong>
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-center">
          {partners.map((partner, index) => (
            <div key={index} className="bg-white rounded-xl shadow border p-4 flex items-center justify-center h-32">
              <img src={partner.image} alt={partner.name} className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TeamPage;
