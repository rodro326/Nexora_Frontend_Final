import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8003/api/products"
      );

      setProducts(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-lg font-semibold">Loading Products...</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            All Products
          </h1>

          <p className="text-slate-500 mt-1">
            Manage all products from here.
          </p>
        </div>

        <Link
          to="/admin/products/add"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"
        >
          + Add Product
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="text-left p-4">Image</th>

              <th className="text-left p-4">Product</th>

              <th className="text-left p-4">Category</th>

              <th className="text-left p-4">Brand</th>

              <th className="text-left p-4">Price</th>

              <th className="text-left p-4">Stock</th>

              <th className="text-left p-4">Status</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr
                key={product.id}
                className="border-t border-slate-200 hover:bg-slate-50"
              >

                <td className="p-4">

                  <img
                    src={
                      product.image
                        ? `http://127.0.0.1:8003/uploads/products/${product.image}`
                        : "https://via.placeholder.com/60"
                    }
                    alt={product.name}
                    className="w-14 h-14 rounded-lg object-cover"
                  />

                </td>

                <td className="p-4 font-medium">
                  {product.name}
                </td>

                <td className="p-4">
                  {product.category?.name}
                </td>

                <td className="p-4">
                  {product.brand?.name}
                </td>

                <td className="p-4">
                  ৳ {product.price}
                </td>

                <td className="p-4">
                  {product.stock}
                </td>

                <td className="p-4">

                  {product.status ? (
                    <span className="text-green-600 font-semibold">
                      Active
                    </span>
                  ) : (
                    <span className="text-red-600 font-semibold">
                      Inactive
                    </span>
                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ProductList;