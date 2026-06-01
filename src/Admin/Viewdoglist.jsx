import React, { useEffect, useState } from 'react';

function ViewCategory() {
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

  async function deleteDoglist(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this dog?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/deleteDoglist/${id}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      setAllCategory(prev =>
        prev.filter(item => item._id !== id)
      );

    } catch (error) {
      console.log("Delete error:", error);
    }
  }

  useEffect(() => {
    getAllCategory();
  }, []);

  return (
    <div className="min-h-screen  py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          🐶 All Dogs List
        </h2>

        {loading ? (
          <div className="text-center text-lg font-medium text-gray-600">
            Loading dogs...
          </div>
        ) : allCategory.length === 0 ? (
          <div className="text-center bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">No Dogs Found 🐾</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allCategory.map((val) => (
              <div
                key={val._id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
              >
                {/* Image */}
                <div className="h-48 bg-gray-200">
                  {val.imgpath ? (
                    <img
                      src={val.imgpath}
                      alt={val.name}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      No Image
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {val.name}
                  </h3>

                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Age:</span> {val.age}
                  </p>

                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Gender:</span> {val.gender}
                  </p>

                  <p className="text-sm text-gray-600 break-all">
                    <span className="font-medium">Category:</span> {val.category?.name || "Unknown"}
                  </p>

                  <p className="text-xs text-gray-400 break-all">
                    ID: {val._id}
                  </p>

                  {/* Delete Button */}
                  <div className="flex justify-end mt-4">
                    <button
                      onClick={() => deleteDoglist(val._id)}
                      className="bg-red-500 hover:bg-red-600 active:scale-95 text-white px-4 py-2 rounded-lg text-sm font-medium transition duration-200"
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewCategory;