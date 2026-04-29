import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await API.get("/products");
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* 🔝 Navbar */}
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-xl font-bold">E-Stationery Store</h1>

        <div className="space-x-4">
          <Link
            to="/login"
            className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* 📌 About Section */}
      <div className="bg-blue-50 py-12 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Welcome to E-Stationery Store
        </h2>

        <p className="max-w-2xl mx-auto text-gray-600">
          Your one-stop destination for all stationery needs — from notebooks,
          pens, office supplies to premium study materials.
        </p>
      </div>

      {/* 🛍 Products Section */}
      <div className="p-6 flex-grow">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Our Products
        </h2>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-center">No products found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              
              <Link key={p._id} to={`/product/${p._id}`}>
                <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg hover:scale-105 transition duration-300 cursor-pointer">
                  
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/200";
                    }}
                  />

                  <h3 className="text-lg font-medium mb-1">
                    {p.name}
                  </h3>

                  <p className="text-blue-600 font-semibold">
                    ₹{p.price}
                  </p>

                </div>
              </Link>

            ))}
          </div>
        )}
      </div>

      {/* 📞 Footer */}
      <div className="bg-gray-900 text-white py-10 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>

          <p>Email: support@estationery.com</p>
          <p>Phone: +91 9000000000</p>

          <p className="mt-4 text-gray-400 text-sm">
            © 2026 E-Stationery Store. All rights reserved.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Home;