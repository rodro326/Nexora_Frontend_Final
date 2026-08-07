import { useEffect, useState } from "react";
import api from "../../services/api";

function Categories() {

  const [categories, setCategories] = useState([]);


  const fetchCategories = async () => {

    try {

      const response = await api.get("/categories");

      console.log(response.data);

      setCategories(response.data.data);

    } catch (error) {

      console.log(error);

    }

  };


  useEffect(() => {

    fetchCategories();

  }, []);



  return (

    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Categories
      </h1>


      <div className="bg-white shadow rounded-xl p-6">


        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left p-3">
                ID
              </th>

              <th className="text-left p-3">
                Name
              </th>

              <th className="text-left p-3">
                Status
              </th>

            </tr>

          </thead>


          <tbody>


            {categories.map((category) => (

              <tr
                key={category.id}
                className="border-b"
              >

                <td className="p-3">
                  {category.id}
                </td>


                <td className="p-3">
                  {category.name}
                </td>


                <td className="p-3">

                  {category.status === 1 
                    ? "Active" 
                    : "Inactive"
                  }

                </td>


              </tr>

            ))}


          </tbody>


        </table>


      </div>


    </div>

  );

}


export default Categories;