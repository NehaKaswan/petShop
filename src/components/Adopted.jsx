import React from "react";

function AdoptedDogs({ adoptedDogs }) {
  if (!adoptedDogs || adoptedDogs.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Adopted Dogs 🐾</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {adoptedDogs.map((dog) => (
          <div
            key={dog._id}
            className="bg-white shadow-md p-2 rounded-xl flex flex-col items-center"
          >
            <img
              src={dog.imgpath}
              alt={dog.name}
              className="w-full h-36 object-cover rounded-md"
            />
            <h3 className="text-lg font-semibold mt-2 text-center">
              {dog.name}
            </h3>
            <span className="text-green-600 font-medium mt-1">Adopted ❤️</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdoptedDogs;