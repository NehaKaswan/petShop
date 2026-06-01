import React, { useState, useEffect } from "react";

function Adoption() {
  const [allCategory, setAllCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getAllCategory() {
    try {
      const res = await fetch("http://localhost:5000/api/getDoglist");
      const data = await res.json();
      setAllCategory(data.allDoglist);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAllCategory();
  }, []);

  return (
    <div className="min-h-screen py-10 px-4 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center mb-4 text-gray-900">
          🐶 Dogs Available for Adoption
        </h2>
        <h1 className="text-3xl font-semibold text-center mb-12 text-gray-900">
          Find your forever friend today.
        </h1>

        {loading ? (
          <div className="text-center text-lg font-medium text-gray-600">
            Loading dogs...
          </div>
        ) : allCategory.length === 0 ? (
          <div className="text-center p-8 rounded-xl shadow-lg">
            <p className="text-gray-500 text-lg">No Dogs Available 🐾</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {allCategory.map((dog) => (
              <div
                key={dog._id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col
                           transform transition duration-300 hover:-translate-y-3 hover:scale-105 hover:shadow-2xl"
              >
                {/* Dog Image */}
                <div className="h-64 w-full overflow-hidden rounded-t-2xl">
                  {dog.imgpath ? (
                    <img
                      src={dog.imgpath}
                      alt={dog.name}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">
                      No Image Available
                    </div>
                  )}
                </div>

                {/* Dog Details */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {dog.name}
                  </h3>

                  {/* Details in separate rows */}
                  <div className="mb-2 text-gray-700 text-lg">
                    <strong>Age:</strong> {dog.age}
                  </div>
                  <div className="mb-2 text-gray-700 text-lg">
                    <strong>Gender:</strong> {dog.gender}
                  </div>
                  <div className="mb-2 text-gray-700 text-lg">
                    <strong>Category:</strong> {dog.category?.category  || "Unknown"}
                  </div>

                  {/* Adopt Button */}
                  <button
                    className="mt-4 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold text-lg transition duration-200 shadow-md hover:shadow-lg"
                  >
                    ❤️ Adopt Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Adoption;
