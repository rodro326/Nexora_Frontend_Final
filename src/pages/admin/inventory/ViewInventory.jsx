import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ViewInventory() {
  const { id } = useParams();

  const [inventory, setInventory] = useState(null);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8003/api/inventories/${id}`
      );

      setInventory(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!inventory) {
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-lg font-semibold">
          Loading Inventory...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            View Inventory
          </h1>

          <p className="text-gray-500 mt-1">
            Inventory Details
          </p>
        </div>

        <Link
          to="/admin/inventories"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          ← Back
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow border p-8">

        <div className="space-y-5">

          <div>
            <h3 className="text-sm text-gray-500">
              Inventory ID
            </h3>

            <p className="font-semibold text-lg">
              #{inventory.id}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Product Name
            </h3>

            <p className="font-semibold text-lg">
              {inventory.product?.name}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Current Stock
            </h3>

            <p>{inventory.current_stock}</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Minimum Stock
            </h3>

            <p>{inventory.minimum_stock}</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Maximum Stock
            </h3>

            <p>{inventory.maximum_stock ?? "-"}</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Status
            </h3>

            {inventory.status ? (
              <span className="text-green-600 font-semibold">
                Active
              </span>
            ) : (
              <span className="text-red-600 font-semibold">
                Inactive
              </span>
            )}
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Created At
            </h3>

            <p>
              {new Date(inventory.created_at).toLocaleString()}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Updated At
            </h3>

            <p>
              {new Date(inventory.updated_at).toLocaleString()}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewInventory;