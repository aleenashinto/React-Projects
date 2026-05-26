const features = [
  "Secure Blockchain",
  "Fast Transactions",
  "Low Fees",
  "Decentralized Network",
];

function Features() {
  return (
    <section className="py-20 bg-gray-950 text-white text-center">
      <h2 className="text-4xl font-bold mb-10">Features</h2>

      <div className="grid md:grid-cols-4 gap-6 px-6">
        {features.map((item, i) => (
          <div key={i} className="bg-black p-6 rounded-xl border border-blue-800">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;