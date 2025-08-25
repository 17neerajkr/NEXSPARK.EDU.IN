import React, { useRef } from "react"
import emailjs from "@emailjs/browser"

export default function ContactPage() {
  const form = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs
      .sendForm(
        "service_nexspark", // ✅ Your Service ID
        "template_nexspark", // ✅ Your Template ID
        form.current,
        "qaLJQM5j1AlS5j2rn" // ✅ Your Public Key
      )
      .then(
        (result) => {
          console.log("Message sent:", result.text)
          alert("✅ Message sent successfully!")
          form.current.reset()
        },
        (error) => {
          console.error("Failed:", error.text)
          alert("❌ Failed to send message, try again later.")
        }
      )
  }

  return (
    <div className="pt-28 px-4 pb-12 bg-gradient-to-b from-blue-100 to-white min-h-screen">
      {/* Header Box */}
      <div className="text-center mb-12 rounded-lg p-6 transition duration-300 hover:shadow-[0_0_20px_4px_rgba(59,130,246,0.6)]">
        <h1 className="text-4xl font-bold mb-2 text-green-600">
          We’d love to hear from you
        </h1>
        <p className="text-lg text-gray-700">
          Whether you have a question about features, trials, pricing, need a
          demo, or anything else, our team is ready to answer all your
          questions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Address Section */}
        <div className="rounded-lg p-6 transition duration-300 hover:shadow-[0_0_25px_5px_rgba(59,130,246,0.6)]">
          <h2 className="text-2xl font-semibold mb-4 text-center text-pink-600">
            Visit our team to say thanks!
          </h2>
          <ul className="space-y-2 text-gray-800">
            <li>
              <strong>Address:</strong> 123 Freshworks Blvd, Innovation Park, CA
              90210
            </li>
            <li>
              <strong>Phone:</strong> +1 (855) 747 6767
            </li>
            <li>
              <strong>Salutation:</strong> Hello! We’re happy to help.
            </li>
          </ul>
          <p className="mt-4 text-sm">
            Email:
            <a href="mailto:sales@freshworks.com" className="text-blue-600">
              {" "}
              sales@freshworks.com
            </a>{" "}
            |
            <a href="mailto:support@freshworks.com" className="text-blue-600">
              {" "}
              support@freshworks.com
            </a>
          </p>
          <p className="text-sm">(Availability 24*5)</p>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white p-8 rounded-xl transition duration-300 hover:shadow-[0_0_25px_5px_rgba(59,130,246,0.6)]">
          <h2 className="text-2xl font-semibold mb-6">Get in touch with us</h2>
          <form ref={form} onSubmit={sendEmail} className="space-y-4">
            <div className="flex gap-4">
              <input
                type="text"
                name="user_firstname"
                placeholder="First Name"
                className="w-1/2 p-3 border rounded-md"
                required
              />
              <input
                type="text"
                name="user_lastname"
                placeholder="Last Name"
                className="w-1/2 p-3 border rounded-md"
                required
              />
            </div>
            <input
              type="email"
              name="user_email"
              placeholder="Email"
              className="w-full p-3 border rounded-md"
              required
            />
            <select
              name="query_type"
              className="w-full p-3 border rounded-md"
              required
            >
              <option value="">Type of query</option>
              <option value="Sales">Sales</option>
              <option value="Support">Support</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="tel"
              name="user_phone"
              placeholder="Phone Number"
              className="w-full p-3 border rounded-md"
            />
            <textarea
              name="message"
              placeholder="Your message"
              className="w-full p-3 border rounded-md h-32"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
