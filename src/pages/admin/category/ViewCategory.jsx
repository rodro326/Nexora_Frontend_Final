import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ViewCategory() {
  const { id } = useParams();

  const [category, setCategory] = useState(null);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8003/api/categories/${id}`
      );

      setCategory(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!category) {
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-lg font-semibold">
          Loading Category...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            View Category
          </h1>

          <p className="text-gray-500 mt-1">
            Category Details
          </p>
        </div>

        <Link
          to="/admin/categories"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          ← Back
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow border p-8">

        <div className="flex gap-10">

          <img
            src={
              category.image
                ? `http://127.0.0.1:8003/uploads/categories/${category.image}`
                : "https://via.placeholder.com/200"
            }
            alt={category.name}
            className="w-52 h-52 rounded-xl object-cover border"
          />

          <div className="flex-1 space-y-5">

            <div>
              <h3 className="text-sm text-gray-500">
                Category ID
              </h3>

              <p className="font-semibold text-lg">
                #{category.id}
              </p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
                Category Name
              </h3>

              <p className="font-semibold text-lg">
                {category.name}
              </p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
                Slug
              </h3>

              <p>{category.slug}</p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
                Description
              </h3>

              <p>{category.description}</p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
                Status
              </h3>

              {category.status ? (
                <span className="text-green-600 font-semibold">
                  Active
                </span>
              ) : (
                <span className="text-red-600 font-semibold">
                  Inactive
                </span>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewCategory;