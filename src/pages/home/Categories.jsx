import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  BatteryCharging,
  Sun,
  Wrench,
  Home,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";

import { getCategories } from "../../services/categoryService";


const categoryDesign = {
  "IPS / UPS": {
    icon: Zap,
    iconBg: "#e6f0ff",
    iconColor: "#2563eb",
    border: "#dbeafe",
  },

  "Batteries": {
    icon: BatteryCharging,
    iconBg: "#e6f9f0",
    iconColor: "#0f9d58",
    border: "#d1fae5",
  },

  "Solar Panels": {
    icon: Sun,
    iconBg: "#fff7e0",
    iconColor: "#d97706",
    border: "#fef3c7",
  },

  "Inverters": {
    icon: Zap,
    iconBg: "#f2e9ff",
    iconColor: "#7c3aed",
    border: "#ede9fe",
  },

  "Accessories": {
    icon: Wrench,
    iconBg: "#ffe9ec",
    iconColor: "#e11d48",
    border: "#fecdd3",
  },

  "Home Solutions": {
    icon: Home,
    iconBg: "#e6fbfb",
    iconColor: "#0891b2",
    border: "#cffafe",
  },
};


const defaultDesign = {
  icon: Zap,
  iconBg: "#e6f0ff",
  iconColor: "#2563eb",
  border: "#dbeafe",
};


function Categories() {

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const fetchCategories = async () => {

      try {

        const response = await getCategories();

        console.log("All Categories:", response);

        setCategories(response.data || []);

      } catch (error) {

        console.error("Failed to load categories:", error);

      } finally {

        setLoading(false);

      }

    };

    fetchCategories();

  }, []);


  return (

    <section className="relative min-h-screen overflow-hidden bg-slate-50">

      {/* decorative background */}
      <div className="pointer-events-none absolute -top-40 -right-32 w-[32rem] h-[32rem] rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-96 -left-32 w-[26rem] h-[26rem] rounded-full bg-indigo-200/30 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-12">


        {/* Back Button */}

        <button
          onClick={() => navigate("/")}
          className="group flex items-center gap-2 text-blue-600 font-semibold mb-10 hover:text-blue-700 transition"
        >

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-blue-100 shadow-sm transition group-hover:-translate-x-0.5 group-hover:shadow-md cursor-pointer">
            <ArrowLeft size={16} />
          </span>

         <h1 className="cursor-pointer">Back to Home</h1> 

        </button>


        {/* Heading */}

        <div className="mb-12">

        

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">

            All Categories

          </h1>

          <p className="text-slate-500 mt-4 text-lg max-w-xl">

            Browse all product categories

          </p>

        </div>


        {/* Loading */}

        {loading && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 border border-slate-100 animate-pulse"
              >
                <div className="w-20 h-20 rounded-full bg-slate-100 mx-auto mb-5" />
                <div className="h-4 w-2/3 bg-slate-100 rounded mx-auto mb-3" />
                <div className="h-3 w-1/2 bg-slate-100 rounded mx-auto" />
              </div>
            ))}

          </div>

        )}


        {/* Categories */}

        {!loading && categories.length === 0 && (

          <div className="flex flex-col items-center justify-center text-center py-24 bg-white rounded-3xl border border-dashed border-slate-200">

            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-5">
              <LayoutGrid size={28} className="text-slate-400" />
            </div>

            <p className="text-slate-500 text-lg">

              No categories found.

            </p>

          </div>

        )}


        {!loading && categories.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {categories.map((category) => {

              const design =
                categoryDesign[category.name] || defaultDesign;

              const Icon = design.icon;


              return (

                <div
                  key={category.id}
                  onClick={() => navigate(`/category/${category.id}`)}
                  className="group relative bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
                  style={{
                    border: `1px solid ${design.border}`,
                  }}
                >

                 {/* Category Image */}

<div
  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 overflow-hidden ring-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
  style={{
    backgroundColor: design.iconBg,
    "--tw-ring-color": design.iconBg,
  }}
>

  {category.image ? (

    <img
      src={`http://127.0.0.1:8000/uploads/categories/${category.image}`}
      alt={category.name}
      className="w-full h-full object-cover object-center"
    />

  ) : (

    <Icon
      size={30}
      style={{
        color: design.iconColor,
      }}
    />

  )}

</div>


                  {/* Category Name */}

                  <h2 className="text-xl font-semibold text-slate-900">

                    {category.name}

                  </h2>


                  {/* Description */}

                  {category.description && (

                    <p className="text-sm text-slate-500 mt-2 line-clamp-2">

                      {category.description}

                    </p>

                  )}


                  {/* Status */}

                  <p
                    className="text-sm font-medium mt-5 inline-flex items-center gap-1.5 transition group-hover:gap-2.5"
                    style={{ color: design.iconColor }}
                  >

                    Browse Products
                    <ArrowRight size={14} />

                  </p>

                </div>

              );

            })}

          </div>

        )}

      </div>

    </section>

  );

}


export default Categories;