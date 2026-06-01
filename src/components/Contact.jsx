import {  CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";
import ad1 from "../assets/ad1.jpg"; // adjust path if needed

function Contact() {

  const [name, SetName] = useState("");
  const [email, SetEmail] = useState("");
  const [msg, SetMsg] = useState("");
  const [subject, SetSubject] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [warning, setWarning] = useState(""); // warning message

  function login(e) {
    e.preventDefault(); // prevent default form submit

    // ✅ Validation
    if (!name || !email || !subject || !msg) {
      setWarning("Please fill out all fields before submitting! 🐾");
      return;
    }

    // clear warning if all fields filled
    setWarning("");

    // POST request
    fetch("http://localhost:5000/api/contact", {
      method: "POST",
      body: JSON.stringify({ name, email, subject, msg }),
      headers: {
        "content-type": "application/json"
      }
    })
      .then(res => res.json())
      .then(data => {
        setShowPopup(true);

        // clear form
        SetName("");
        SetEmail("");
        SetSubject("");
        SetMsg("");

        // auto close popup after 3 seconds
        setTimeout(() => setShowPopup(false), 3000);
      })
      .catch(err => console.log(err));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 flex items-center justify-center p-8">

      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden max-w-6xl w-full grid md:grid-cols-2">

        {/* Left Image */}
        <div className="hidden md:block">
          <img
            src={ad1}
            alt="Pet Shop"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="p-10">
          <h1 className="text-4xl font-bold text-orange-500 mb-2">
            🐾 Get In Touch
          </h1>

          <p className="text-gray-500 mb-4">
            We'd love to hear from you and your furry friends!
          </p>

          {/* ⚠ Warning message */}
          {warning && (
            <div className="flex items-center gap-2 bg-red-100 text-red-700 p-3 rounded-lg mb-4">
              <AlertCircle size={20} />
              <span>{warning}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={login}>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => SetName(e.target.value)}
              className="w-full border-2 border-orange-200 focus:border-orange-400 rounded-xl p-3 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => SetEmail(e.target.value)}
              className="w-full border-2 border-orange-200 focus:border-orange-400 rounded-xl p-3 outline-none"
            />

            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => SetSubject(e.target.value)}
              className="w-full border-2 border-orange-200 focus:border-orange-400 rounded-xl p-3 outline-none"
            />

            <textarea
              placeholder="Your Message"
              value={msg}
              onChange={(e) => SetMsg(e.target.value)}
              rows="4"
              className="w-full border-2 border-orange-200 focus:border-orange-400 rounded-xl p-3 outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300 hover:scale-105"
            >
              🐶 Send Message
            </button>

          </form>
        </div>
      </div>

      {/* ✅ Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center animate-bounce">
            <CheckCircle size={50} className="text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">
              Your question is noted!
            </h2>
            <p className="text-gray-500 mt-2">
              We will contact you soon 🐾
            </p>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-5 bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Contact;