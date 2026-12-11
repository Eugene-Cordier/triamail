
export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 px-5 py-12 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <a href="#accueil" className="text-2xl font-bold tracking-tight">
              tria<span className="text-violet-400">mail.</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Une messagerie plus claire, une organisation plus simple.
              Découvrez une nouvelle façon de penser vos emails.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold">Navigation</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li><a href="#accueil" className="hover:text-white">Accueil</a></li>
                <li><a href="/bibliotheque" className="hover:text-white">Bibliothèque</a></li>
                <li><a href="/tarifs" className="hover:text-white">Tarifs</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li><a href="/devis" className="hover:text-white">Demander un devis</a></li>
                <li><a href="#essai" className="hover:text-white">Essai gratuit</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-500 sm:flex sm:justify-between">
          <p>© 2026 Triamail. Tous droits réservés.</p>
          <p className="mt-2 sm:mt-0">Une boîte mail plus claire.</p>
        </div>
      </div>
    </footer>
  );
}
