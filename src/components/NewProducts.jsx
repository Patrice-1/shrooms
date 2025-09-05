import React, { useState } from "react";

function NewProducts() {
  const [newProducts, setNewProducts] = useState([]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    const form = e.target;
    const newProduct = {
      name: form.name.value,
      description: form.description.value,
      price: form.price.value,
      imageurl: form.imageurl.value,
    };
    setNewProducts([...newProducts, newProduct]);
    form.reset();
  };

  const handleEditProduct = (index) => {
    const product = newProducts[index];
    const updatedProducts = [...newProducts];

    updatedProducts[index] = {
      name: prompt("Enter new product name:", product.name) || product.name,
      description:
        prompt("Enter new product description:", product.description) ||
        product.description,
      price: prompt("Enter new product price:", product.price) || product.price,
      imageurl:
        prompt("Enter new product image URL:", product.imageurl) ||
        product.imageurl,
    };

    setNewProducts(updatedProducts);
  };

  const handleDeleteProduct = (index) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updatedProducts = newProducts.filter((_, i) => i !== index);
      setNewProducts(updatedProducts);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 rounded-lg border border-gold-700">
      <h1 className="text-4xl font-bold mb-8 text-center text-gold-500">
        Product Management
      </h1>

      {/* Add Product Form */}
      <form
        onSubmit={handleAddProduct}
        className="max-w-2xl mx-auto mb-12 p-6 rounded-lg bg-gray-900 border border-gold-300"
      >
        <h2 className="text-2xl font-semibold mb-6 text-gold-400">
          Add New Product
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            className="bg-gray-800 border border-gold-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500 focus:outline-none"
            required
          />
          <input
            type="number"
            step="0.01"
            name="price"
            placeholder="Product Price"
            className="bg-gray-800 border border-gold-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500 focus:outline-none"
            required
          />
          <input
            type="text"
            name="description"
            placeholder="Product Description"
            className="bg-gray-800 border border-gold-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500 focus:outline-none md:col-span-2"
            required
          />
          <input
            type="url"
            name="imageurl"
            placeholder="Product Image URL"
            className="bg-gray-800 border border-gold-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-gold-500 focus:outline-none md:col-span-2"
            required
          />
          <button
            type="submit"
            className="bg-gold-600 hover:bg-gold-700 text-black font-bold rounded-lg p-3 transition md:col-span-2"
          >
            Add Product
          </button>
        </div>
      </form>

      {/* Products Grid */}
      {newProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-900 rounded-xl border border-gold-700">
          <div className="text-5xl mb-4">🛍️</div>
          <h2 className="text-2xl font-medium text-gold-400">
            No products yet
          </h2>
          <p className="text-gray-400">
            Add your first product using the form above
          </p>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-semibold mb-6 text-center text-gold-400">
            Your Products ({newProducts.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newProducts.map((product, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gold-800"
              >
                <div className="relative">
                  <img
                    src={product.imageurl}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300x200/111827/EDBA02?text=Image+Not+Found";
                    }}
                  />
                  <span className="absolute top-2 right-2 bg-gold-600 text-black text-xs font-bold px-2 py-1 rounded">
                    ${product.price}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-gold-300 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {product.description}
                  </p>

                  <div className="flex items-center mb-4">
                    <div className="flex text-gold-400">{"★".repeat(5)}</div>
                    <span className="text-gray-500 text-xs ml-1">(120)</span>
                  </div>

                  <div className="flex justify-between gap-2">
                    <button
                      onClick={() => handleEditProduct(index)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg py-2 transition text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(index)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg py-2 transition text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default NewProducts;
