import React, { useState } from "react";

function Category() {
  const [category, setCategory] = useState("");

  const Submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ category }),
      });

      if (!res.ok) {
        throw new Error("Failed to add category");
      }

      const data = await res.json();
      console.log("Response:", data);

      alert("Category added successfully");
      setCategory("");
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex justify-center items-center py-10">
        <form
          className="bg-white p-6 rounded shadow-md w-full max-w-md"
          onSubmit={Submit}
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            Add a Category
          </h2>

          <input
            type="text"
            placeholder="Add your category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Add Category
          </button>
        </form>
      </div>
    </div>
  );
}

export default Category;
