import React, { useState, useEffect } from "react";

function Doglist() {
  const [imgpath, setImgpath] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [allCategory, setAllCategory] = useState([]);
  const [successMsg, setSuccessMsg] = useState("");

  // Fetch categories
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("http://localhost:5000/api/categories");
        const data = await res.json();
        setAllCategory(data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchCategories();
  }, []);

  // Submit form
  async function submit(e) {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/addDoglist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imgpath,
          name,
          category,
          age,
          gender,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to add dog");
      }
      await res.json();
      setSuccessMsg("Dog added successfully!");
      setImgpath("");
      setName("");
      setCategory("");
      setAge("");
      setGender("");

      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (error) {
      console.log(error);
    }
  }
   async function handleFile(e) {
        let file = e.target.files[0]
        let formData = new FormData()
        formData.append("file", file)
        formData.append("upload_preset", "image123")
        try {
            let res = await fetch(
                "https://api.cloudinary.com/v1_1/dck9gnfbe/image/upload",
                {
                    method: "post",
                    body: formData,
                }
            )
            let data = await res.json()
            setImgpath(data.secure_url)
            console.log(data.secure_url);
        } catch (error) {
            console.log(error);
        }

    }

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-md rounded-md space-y-4">
      {successMsg && (
        <div className="bg-green-100 text-green-800 p-2 rounded">
          {successMsg}
        </div>
      )}

      <form onSubmit={submit}>
        <input
          type="file"
            onChange={handleFile}
          placeholder="Image URL"
          className="w-full border p-2 rounded mb-2"
          required
        />

        <input
          type="text"
          placeholder="Dog Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded mb-2"
          required
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border p-2 rounded mb-2"
          required
        >
          <option value="">Select Category</option>
          {allCategory.map((val) => (
            <option key={val._id} value={val._id}>
              {val.category}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="w-full border p-2 rounded mb-2"
          required
        />
 <label className="flex items-center">
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={gender === "Male"}
          onChange={(e) => setGender(e.target.value)}
          className="mr-1"
          required
        />
        Male
      </label>

      <label className="flex items-center">
        <input
          type="radio"
          name="gender"
          value="Female"
          checked={gender === "Female"}
          onChange={(e) => setGender(e.target.value)}
          className="mr-1"
        />
        Female
      </label>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Submit Dog
        </button>
      </form>
    </div>
  );
}

export default Doglist;
