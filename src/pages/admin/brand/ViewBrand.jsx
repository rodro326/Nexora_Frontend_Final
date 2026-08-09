import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ViewBrand() {
  const { id } = useParams();

const [brand, setBrand] = useState(null);

  useEffect(() => {
    fetchBrand();
  }, []);

  const fetchBrand = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8003/api/brands/${id}`
      );

     setBrand(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

 if (!brand){
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-lg font-semibold">
       Loading Brand...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold">
         View Brand
          </h1>

          <p className="text-gray-500 mt-1">
           Brand Details
          </p>
        </div>

        <Link
    to="/admin/brands"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          ← Back
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow border p-8">

        <div className="flex gap-10">

          <img
            src={
              brand.image
                ? `http://127.0.0.1:8003/uploads/brands/${brand.image}`
                : "https://via.placeholder.com/200"
            }
            alt={brand.name}
            className="w-52 h-52 rounded-xl object-cover border"
          />

          <div className="flex-1 space-y-5">

            <div>
              <h3 className="text-sm text-gray-500">
                Brand ID
              </h3>

              <p className="font-semibold text-lg">
             #{brand.id}
              </p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
           Brand Name
              </h3>

              <p className="font-semibold text-lg">
           {brand.name}
              </p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
                Slug
              </h3>

              <p>{brand.slug}</p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
                Description
              </h3>

              <p>{brand.description}</p>
            </div>

            <div>
              <h3 className="text-sm text-gray-500">
                Status
              </h3>

              {brand.status ? (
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

export default ViewBrand;