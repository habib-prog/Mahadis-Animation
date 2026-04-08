function Placeholder({ title }) {
  return (
    <section className="border-t border-white/10 bg-[#14161b] px-5 py-16 text-center md:px-10">
      <h3 className="text-2xl font-semibold text-white/90">{title}</h3>
      <p className="mt-2 text-white/60">Outlet ready for next section/page content.</p>
    </section>
  )
}

export default Placeholder
