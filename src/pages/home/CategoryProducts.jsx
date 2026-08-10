import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

function CategoryProducts() {

  const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedSpecification, setSelectedSpecification] = useState(null);


  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const response = await api.get(`/categories/${id}/products`);

        console.log("Category Products:", response.data);

        setProducts(response.data.data || []);

      } catch (error) {

        console.error("Failed to load category products:", error);

      } finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, [id]);


  return (

    <div className="relative min-h-screen overflow-hidden bg-slate-50 p-4 sm:p-6 lg:p-10">

      {/* decorative background */}
      <div className="pointer-events-none absolute -top-40 -right-32 w-[32rem] h-[32rem] rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-[40rem] -left-32 w-[26rem] h-[26rem] rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">

        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2.5 text-base font-bold text-slate-700 bg-white hover:text-blue-600 hover:border-blue-300 hover:shadow-lg active:scale-[0.97] border border-slate-200 rounded-full pl-4 pr-6 py-3 shadow-sm cursor-pointer transition-all duration-200"
        >
          <span className="text-xl leading-none">←</span>
          Back
        </button>

        <div className="mt-4">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold px-3.5 py-1 mb-3 tracking-wide uppercase ring-1 ring-blue-100">
            Category
          </span>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Category Products
          </h1>

        </div>


        <div className="mt-4 h-px w-full bg-slate-200" />


        {/* Loading */}

        {loading && (

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">

            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden animate-pulse shadow-sm"
              >
                <div className="w-full h-56 bg-slate-100" />
                <div className="p-5">
                  <div className="h-4 w-3/4 bg-slate-100 rounded mb-3" />
                  <div className="h-3 w-1/3 bg-slate-100 rounded mb-5" />
                  <div className="h-6 w-1/2 bg-slate-100 rounded mb-5" />
                  <div className="h-11 w-full bg-slate-100 rounded-xl mb-2" />
                  <div className="h-11 w-full bg-slate-100 rounded-xl" />
                </div>
              </div>
            ))}

          </div>

        )}


        {/* No Products */}

        {!loading && products.length === 0 && (

          <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center text-center py-20 sm:py-24 px-4 bg-white rounded-3xl border border-dashed border-slate-200">

            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-5 text-3xl">
              📦
            </div>

            <p className="text-slate-500 text-base sm:text-lg">
              No products found in this category.
            </p>

          </div>

        )}


        {/* Products */}

        {!loading && products.length > 0 && (

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 sm:gap-6">

            {products.map((product) => {

              const discountPercent =
                product.discount_price &&
                Math.round(
                  ((product.price - product.discount_price) / product.price) * 100
                );

              return (

              <div
                key={product.id}
                className="group relative bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_40px_-12px_rgba(37,99,235,0.18)] hover:-translate-y-1.5 hover:border-blue-100 transition-all duration-300 ease-out"
              >

                {/* top accent line, only visible on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                {/* Product Image */}

                <div className="relative w-full aspect-square sm:h-56 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">

                  {product.image ? (

                    <img
                      src={`http://127.0.0.1:8000/uploads/products/${product.image}`}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />

                  ) : (

                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No Image
                    </div>

                  )}

                  {discountPercent > 0 && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md shadow-red-500/30">
                      -{discountPercent}%
                    </span>
                  )}

                  {/* subtle bottom fade so the image blends into the card */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/70 to-transparent" />

                </div>


                {/* Product Information */}

                <div className="p-5">

                  <div className="flex items-start justify-between gap-2">

                    <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
                      {product.name}
                    </h2>

                    {/* In Stock status */}
                    <span
                      className={`shrink-0 inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        product.stock > 0
                          ? "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200"
                          : "bg-slate-100 text-slate-500 ring-1 ring-slate-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          product.stock > 0 ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
                        }`}
                      />
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </span>

                  </div>


                  {/* Brand */}

                  {product.brand && (

                    <p className="text-sm text-gray-500 mt-1">
                      {product.brand.name}
                    </p>

                  )}

                  <div className="mt-3 h-px w-full bg-slate-100" />


                  {/* Price */}

                  <div className="mt-3.5">

                    {product.discount_price ? (

                      <div className="flex items-baseline gap-2.5">

                        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                          ৳{product.discount_price}
                        </span>

                        <span className="text-sm text-gray-400 line-through">
                          ৳{product.price}
                        </span>

                      </div>

                    ) : (

                      <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        ৳{product.price}
                      </span>

                    )}

                  </div>


                  {/* Buttons */}

                  <div className="mt-5 flex flex-col gap-2.5">

                    {/* Add To Cart */}

                    <button
                      disabled={product.stock <= 0}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer text-white py-3 rounded-xl font-semibold text-sm tracking-wide shadow-md shadow-blue-500/25 disabled:shadow-none transition-all duration-200"
                    >
                      <span aria-hidden="true">🛒</span>
                      Add to Cart
                    </button>


                    {/* View Specification */}

                    <button
                      onClick={() => setSelectedSpecification(product)}
                      className="w-full flex items-center justify-center gap-2 border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/60 active:scale-[0.98] cursor-pointer py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200"
                    >
                      View Specification
                    </button>

                  </div>

                </div>

              </div>

              );

            })}

          </div>

        )}

      </div>


      {/* Specification Modal */}

      {selectedSpecification && (

        <div
          onClick={() => setSelectedSpecification(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6"
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] sm:max-h-[85vh] rounded-2xl sm:rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col"
          >

            {/* Close X */}

            <button
              onClick={() => setSelectedSpecification(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-10 h-10 rounded-full bg-white/95 shadow-md ring-1 ring-slate-100 flex items-center justify-center text-gray-500 hover:text-red-500 hover:bg-red-50 cursor-pointer text-xl leading-none transition"
            >
              ✕
            </button>


            {/* Content */}

            <div className="grid grid-cols-1 md:grid-cols-2 overflow-y-auto md:overflow-hidden">

              {/* LEFT SIDE - IMAGE */}

              <div className="bg-gradient-to-br from-slate-100 to-slate-50 min-h-[240px] sm:min-h-[320px] md:min-h-[500px] flex items-center justify-center p-6 sm:p-8">

                {selectedSpecification.image ? (

                  <img
                    src={`http://127.0.0.1:8000/uploads/products/${selectedSpecification.image}`}
                    alt={selectedSpecification.name}
                    className="w-full h-[220px] sm:h-[320px] md:h-[420px] object-contain rounded-xl drop-shadow-lg"
                  />

                ) : (

                  <div className="text-gray-400">
                    No Image Available
                  </div>

                )}

              </div>


              {/* RIGHT SIDE */}

              <div className="p-6 sm:p-8 md:overflow-y-auto md:max-h-[85vh]">

                {/* Product Name */}

                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 mb-3 uppercase tracking-wide ring-1 ring-blue-100">
                  Product Details
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                  {selectedSpecification.name}
                </h2>


                {/* Description */}

                <div className="mt-5 sm:mt-6">

                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-2">
                    Description
                  </h3>

                  <p className="text-gray-600 leading-7 text-sm sm:text-base">
                    {selectedSpecification.description ||
                      selectedSpecification.short_description ||
                      "No description available."}
                  </p>

                </div>


                {/* Specification */}

                {/* <div className="mt-5 sm:mt-6">

                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-3">
                    Specifications
                  </h3>

                  <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100">

                    {selectedSpecification.specification ? (

                      (() => {

                        let specifications = [];

                        try {

                          specifications =
                            typeof selectedSpecification.specification === "string"
                              ? JSON.parse(selectedSpecification.specification)
                              : selectedSpecification.specification;

                        } catch (error) {

                          specifications = [];

                        }


                        return specifications.length > 0 ? (

                          <div className="grid sm:grid-cols-2 gap-2.5">

                            {specifications.map((spec) => (

                              <div
                                key={spec.id}
                                className="flex flex-col gap-1 px-3.5 py-2.5 rounded-lg bg-white border border-slate-100"
                              >

                                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                                  {spec.key}
                                </span>

                                <span className="text-sm font-semibold text-gray-800">
                                  {spec.value}
                                </span>

                              </div>

                            ))}

                          </div>

                        ) : (

                          <p className="text-gray-500 text-sm">
                            No specification available.
                          </p>

                        );

                      })()

                    ) : (

                      <p className="text-gray-500 text-sm">
                        No specification available.
                      </p>

                    )}

                  </div>

                </div> */}


                {/* Add To Cart */}

                <button
                  className="w-full mt-7 sm:mt-8 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] cursor-pointer text-white py-3 rounded-xl font-semibold text-base sm:text-lg tracking-wide shadow-md shadow-blue-500/25 transition-all duration-200"
                >
                  <span aria-hidden="true">🛒</span>
                  Add to Cart
                </button>


                {/* Close */}

                <button
                  onClick={() => setSelectedSpecification(null)}
                  className="w-full mt-3 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] text-gray-600 cursor-pointer py-3 rounded-xl font-semibold tracking-wide transition-all duration-200"
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}
    </div>

  );

}


export default CategoryProducts;