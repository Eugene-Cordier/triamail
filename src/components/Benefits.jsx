
const benefits = [
  {
    icon: "⏱",
    title: "Gagnez du temps",
    description:
      "Retrouvez plus facilement les messages qui comptent grâce à une organisation claire.",
    color: "bg-violet-100",
  },
  {
    icon: "✉",
    title: "Une boîte plus propre",
    description:
      "Séparez vos différents types de messages pour retrouver une messagerie plus lisible.",
    color: "bg-sky-100",
  },
  {
    icon: "▦",
    title: "Une organisation adaptée",
    description:
      "Découvrez des modèles de tri pensés pour différents profils et usages.",
    color: "bg-indigo-100",
  },
];

export default function Benefits() {
  return (
    <section className="bg-white px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
            Pourquoi Triamail ?
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Reprenez le contrôle de vos emails
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Une messagerie mieux organisée pour vous concentrer sur ce qui compte vraiment.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-100/60"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${benefit.color}`}>
                {benefit.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {benefit.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-500">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
