function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-black via-blue-950 to-black text-white px-4">
      <h1 className="text-5xl md:text-6xl font-bold">
        Next Generation Crypto Platform
      </h1>

      <p className="mt-6 text-gray-300 max-w-xl">
        Secure, decentralized and ultra-fast blockchain ecosystem built for the future.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-blue-500 px-6 py-3 rounded">
          Buy Token
        </button>
        <button className="border border-white px-6 py-3 rounded">
          Whitepaper
        </button>
      </div>
    </section>
  );
}

export default Hero;