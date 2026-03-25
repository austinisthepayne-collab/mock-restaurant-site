export default function MockRestaurantWebsite() {
  const menu = [
    { name: 'Wood-Fired Margherita', desc: 'Fresh mozzarella, basil, tomato sauce', price: '$16' },
    { name: 'Braised Short Rib', desc: 'Creamy polenta, roasted carrots, jus', price: '$28' },
    { name: 'Citrus Salmon', desc: 'Herb rice, grilled asparagus, lemon butter', price: '$24' },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="sticky top-0 z-10 border-b border-stone-800 bg-stone-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-2xl font-semibold tracking-[0.2em]">EMBER & IVY</div>
            <div className="text-xs uppercase tracking-[0.3em] text-stone-400">Modern Neighborhood Kitchen</div>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#menu" className="hover:text-amber-300">Menu</a>
            <a href="#about" className="hover:text-amber-300">About</a>
            <a href="#visit" className="hover:text-amber-300">Visit</a>
            <a href="#reserve" className="hover:text-amber-300">Reserve</a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-700/20 via-transparent to-emerald-700/10" />
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="relative z-10">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-300">Seasonal • Local • Warm</p>
            <h1 className="mb-6 text-5xl font-semibold leading-tight md:text-7xl">A mock restaurant website with real style.</h1>
            <p className="mb-8 max-w-xl text-base leading-7 text-stone-300 md:text-lg">
              Built for a demo restaurant brand, this landing page showcases menu highlights, atmosphere, and a clean reservation call-to-action.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#reserve" className="rounded-2xl bg-amber-300 px-6 py-3 font-medium text-stone-950 transition hover:scale-[1.02]">Book a Table</a>
              <a href="#menu" className="rounded-2xl border border-stone-700 px-6 py-3 font-medium transition hover:border-amber-300 hover:text-amber-300">View Menu</a>
            </div>
          </div>
          <div className="relative z-10">
            <div className="rounded-[2rem] border border-stone-800 bg-stone-900/80 p-6 shadow-2xl">
              <div className="grid gap-4">
                <div className="rounded-3xl border border-stone-800 bg-stone-950 p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-stone-400">Tonight’s Feature</p>
                  <h2 className="mt-3 text-3xl font-semibold">Chef’s Tasting</h2>
                  <p className="mt-3 text-stone-300">Five rotating courses inspired by late-winter produce and wood-fire cooking.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-stone-800 bg-stone-950 p-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-stone-400">Hours</p>
                    <p className="mt-3 text-lg">Tue–Sun</p>
                    <p className="text-stone-300">5:00 PM – 10:00 PM</p>
                  </div>
                  <div className="rounded-3xl border border-stone-800 bg-stone-950 p-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-stone-400">Location</p>
                    <p className="mt-3 text-lg">Downtown Mock City</p>
                    <p className="text-stone-300">123 Market Street</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300">Sample Menu</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Signature dishes</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-stone-400">Swap these with your own dishes, pricing, and descriptions to fit any restaurant concept.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {menu.map((item) => (
            <div key={item.name} className="rounded-[2rem] border border-stone-800 bg-stone-900 p-6 shadow-lg">
              <div className="mb-3 flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <span className="rounded-full bg-stone-800 px-3 py-1 text-sm text-amber-300">{item.price}</span>
              </div>
              <p className="leading-7 text-stone-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-stone-800 bg-stone-900/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300">About</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Designed to feel upscale, warm, and modern.</h2>
          </div>
          <div className="space-y-4 text-stone-300 leading-7">
            <p>
              This mock concept works well for a steakhouse, Italian restaurant, wine bar, or chef-driven neighborhood spot.
            </p>
            <p>
              You can easily change the brand name, colors, menu items, location, and reservation button to match your idea.
            </p>
          </div>
        </div>
      </section>

      <section id="visit" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[2rem] border border-stone-800 bg-stone-900 p-6">
            <h3 className="text-xl font-semibold">Visit Us</h3>
            <p className="mt-3 text-stone-300">123 Market Street<br />Mock City, ST 12345</p>
          </div>
          <div className="rounded-[2rem] border border-stone-800 bg-stone-900 p-6">
            <h3 className="text-xl font-semibold">Hours</h3>
            <p className="mt-3 text-stone-300">Tuesday–Thursday: 5–9 PM<br />Friday–Sunday: 5–10 PM</p>
          </div>
          <div id="reserve" className="rounded-[2rem] border border-amber-400/30 bg-amber-300/10 p-6">
            <h3 className="text-xl font-semibold">Reservations</h3>
            <p className="mt-3 text-stone-300">Use this section for OpenTable, Resy, or a mock booking form.</p>
            <button className="mt-5 rounded-2xl bg-amber-300 px-5 py-3 font-medium text-stone-950">Reserve Now</button>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-800 px-6 py-8 text-center text-sm text-stone-500">
        Mock restaurant website demo • Built for preview and customization
      </footer>
    </div>
  );
}
