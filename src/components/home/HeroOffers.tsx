import { TicketPercent } from 'lucide-react';

type Offer = {
  title: string;
  subtitle: string;
  code: string;
  gradient: string;
};

const OFFERS: Offer[] = [
  {
    title: 'Flat ₹125 OFF',
    subtitle: 'On orders above ₹399',
    code: 'FOOD125',
    gradient: 'from-swiggy to-rose-500',
  },
  {
    title: 'Up to 60% OFF',
    subtitle: 'Top restaurants near you',
    code: 'TOP60',
    gradient: 'from-amber-500 to-swiggy',
  },
  {
    title: 'Free Delivery',
    subtitle: 'On selected outlets today',
    code: 'FREEDEL',
    gradient: 'from-emerald-500 to-teal-500',
  },
];

export function HeroOffers() {
  return (
    <section className="pt-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="rounded-3xl bg-white shadow-soft border border-slate-100 overflow-hidden">
          <div className="px-6 py-6 md:px-10 md:py-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="animate-fade-up">
                <div className="text-sm font-semibold text-swiggy tracking-wide">
                  ORDER NOW
                </div>
                <h1 className="text-2xl md:text-4xl font-bold text-slate-900 leading-tight">
                  Cravings delivered fast.
                  <br className="hidden md:block" /> Deals that feel unreal.
                </h1>
                <p className="mt-2 text-slate-600 max-w-xl">
                  Discover restaurants, cuisines, and top picks near you—curated like a
                  production food app.
                </p>
              </div>

              <div className="flex items-center gap-2 text-slate-600">
                <TicketPercent className="w-5 h-5 text-swiggy" />
                <span className="text-sm font-medium">
                  Use coupons at checkout for extra savings
                </span>
              </div>
            </div>

            <div className="mt-6 flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {OFFERS.map((offer) => (
                <div
                  key={offer.code}
                  className={`min-w-[260px] md:min-w-[300px] rounded-2xl bg-gradient-to-br ${offer.gradient} text-white p-5 shadow-soft hover:shadow-softHover transition-shadow`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-lg font-bold">{offer.title}</div>
                      <div className="text-white/90 text-sm">{offer.subtitle}</div>
                    </div>
                    <div className="text-[11px] font-semibold bg-white/20 px-2 py-1 rounded-full">
                      LIMITED
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-xs text-white/90">Coupon</div>
                    <div className="text-sm font-bold tracking-wider bg-white/15 px-3 py-1.5 rounded-full">
                      {offer.code}
                    </div>
                  </div>

                  <div className="sr-only">{offer.code}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

