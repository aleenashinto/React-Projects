function About() {
  return (
    <section className="py-20 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="bg-blue-900 h-80 rounded-xl"></div>

        <div>
          <h2 className="text-4xl font-bold mb-4">About Cryco</h2>
          <p className="text-gray-300">
            Cryco is a next-gen blockchain platform designed for speed,
            security, and scalability. We empower decentralized finance
            for everyone.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-2xl font-bold text-blue-400">10K+</h3>
              <p>Users</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-400">500+</h3>
              <p>Projects</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;