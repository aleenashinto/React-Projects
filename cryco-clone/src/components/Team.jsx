function Team() {
  return (
    <section className="py-20 bg-black text-white text-center">
      <h2 className="text-4xl font-bold mb-10">Team</h2>

      <div className="grid md:grid-cols-3 gap-6 px-6">
        {[1,2,3].map((item) => (
          <div key={item} className="bg-gray-900 p-6 rounded-xl">
            <div className="h-40 bg-blue-800 rounded mb-4"></div>
            <h3 className="font-bold">Member {item}</h3>
            <p className="text-gray-400">Blockchain Developer</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;