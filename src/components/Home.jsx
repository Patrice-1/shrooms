import React from 'react'
import { Link } from 'react-router-dom';

function Home() {

    const product = {
        name: "Mushroom Blend",
        description: "A delightful mix of wild mushrooms, perfect for any dish.",
        price: "$19.99",
        imageurl : "https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg",
        };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative min-w-full">
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "ThreeDLightShadow",
          color: "white",
          opacity: "0.7",
        }}
      >
        <h1 className="opacity-100 text-4xl font-bold text-center mt-10">
          Welcome to the Shrooms App. Your best Mushroom shopping site.
        </h1>
        <div className="justify-between mt-8 gap-4 px-12 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <div className="flex flex-col justify-center mt-8">
            <img
              src={product.imageurl}
              alt={product.name}
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom2"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price<strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom3"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom3"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom3"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom3"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom3"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom3"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
          <div className="flex flex-col justify-center mt-8">
            <img
              src="https://foragerchef.com/wp-content/uploads/2022/11/Mushroom-blend-2020-5.jpg"
              alt="Mushroom3"
              className="w-64 h-64 rounded-full shadow-lg"
            />
            <caption>
              <em>{product.name}</em>
            </caption>
            <p>
              Price: <strong>{product.price}</strong>
            </p>
            <p>{product.description}</p>
          </div>
        </div>
        <div>
          <p className="text-lg text-center mt-4">
            Explore our wide range of mushroom products and learn more about us.
          </p>
          <div className="flex space-x-4 justify-center mt-8">
            <Link
              to="/products"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              View Products
            </Link>
            <Link
              to="/about"
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              About Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home
