import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function ViewCustomer() {
  const { id } = useParams();

  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    fetchCustomer();
  }, []);

  const fetchCustomer = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8003/api/users/${id}`
      );

      setCustomer(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!customer) {
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-lg font-semibold">
          Loading Customer...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            View Customer
          </h1>

          <p className="text-gray-500 mt-1">
            Customer Details
          </p>
        </div>

        <Link
          to="/admin/customers"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          ← Back
        </Link>

      </div>

      <div className="bg-white rounded-xl shadow border p-8">

        <div className="space-y-5">

          <div>
            <h3 className="text-sm text-gray-500">
              Customer ID
            </h3>

            <p className="font-semibold text-lg">
              #{customer.id}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Name
            </h3>

            <p className="font-semibold text-lg">
              {customer.name}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Email
            </h3>

            <p>{customer.email}</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Role
            </h3>

            <p>{customer.role}</p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Email Verification
            </h3>

            {customer.email_verified_at ? (
              <span className="text-green-600 font-semibold">
                Verified
              </span>
            ) : (
              <span className="text-red-600 font-semibold">
                Pending
              </span>
            )}
          </div>

          <div>
            <h3 className="text-sm text-gray-500">
              Registered At
            </h3>

            <p>
              {new Date(customer.created_at).toLocaleString()}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewCustomer;