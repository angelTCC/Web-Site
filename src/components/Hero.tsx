export default function Hero() {
  return (
    <section className="h-[60vh] flex flex-col justify-center items-center text-center bg-gray-100 p-8">
      
      <h2 className="text-gray-700 text-4xl font-bold mb-4">
        Bienvenido a nuestra panadería
      </h2>
      
      <p className="text-gray-700 max-w-xl">
        El mejor pan artesanal, hecho con amor y tradición.
      </p>
      
      <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        Ver productos
      </button>

    </section>
  );
}
