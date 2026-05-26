function Card({ title, description }) {
  return (
    <div className="bg-slate-800 text-white p-6 rounded-3xl shadow-lg w-80">

      <h2 className="text-2xl font-bold mb-3">
        {title}
      </h2>

      <p className="text-gray-300">
        {description}
      </p>

    </div>
  )
}

export default Card