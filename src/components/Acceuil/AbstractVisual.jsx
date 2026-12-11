
export default function AbstractVisual() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center">
      <div className="absolute h-4/5 w-4/5 rounded-full bg-violet-100" />
      <div className="absolute right-8 top-8 h-20 w-20 rounded-full bg-sky-200/70 blur-sm" />
      <div className="absolute bottom-8 left-5 h-16 w-16 rounded-full bg-violet-300/60 blur-sm" />

      <div className="relative w-[85%] rotate-[-4deg] rounded-3xl border border-white/80 bg-white/80 p-5 shadow-2xl shadow-violet-200/70 backdrop-blur">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">VOTRE BOÎTE MAIL</p>
            <p className="mt-1 text-lg font-bold text-slate-800">Tout est organisé.</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-xl">
            ✉
          </div>
        </div>

        <div className="space-y-3">
          {[
            { icon: "📁", name: "Professionnel", count: "12 messages", color: "bg-violet-100" },
            { icon: "⭐", name: "Important", count: "08 messages", color: "bg-amber-100" },
            { icon: "📰", name: "Newsletters", count: "24 messages", color: "bg-sky-100" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-800">{item.name}</p>
                <p className="text-xs text-slate-400">{item.count}</p>
              </div>
              <span className="text-violet-500">✓</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl bg-violet-50 p-3">
          <span className="text-violet-600">✦</span>
          <p className="text-xs font-medium text-violet-700">
            Votre boîte mail retrouve sa clarté.
          </p>
        </div>
      </div>

      <div className="absolute right-0 top-1/3 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-violet-600 text-2xl text-white shadow-xl shadow-violet-300">
        ✓
      </div>
    </div>
  );
}
