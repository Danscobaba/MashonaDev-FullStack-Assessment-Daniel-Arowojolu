const DashboardHero = () => {
  return (
    <div className="space-y-4">
      <section
        className="relative  overflow-hidden rounded-[8px] px-4 py-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] sm:px-6 lg:px-8 xl:px-10 h-[150px] md:h-[250px]"
        style={{
          backgroundColor: 'var(--color-brand-900)',
          backgroundImage: "url('/images/dash-hero.jpg')",
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundBlendMode: 'multiply',
        }}
      >
        <div className="absolute inset-0 bg-dashboard-900/14" />

        <div className="flex h-full justify-between items-end-safe pb-4">
          <div className="max-w-125">
            <h2 className="text-lg font-extrabold uppercase leading-6 md:leading-11 tracking-[-2px] text-white md:text-[2.7rem]">
              Keep up with your business needs
            </h2>
          </div>
          <img
            alt=""
            aria-hidden="true"
            className="pointer-events-none  h-auto w-[130px] md:w-[280px] "
            src="/images/earth-boxes-cardboard-texture%201.png"
          />
        </div>

      </section>

      <div className="flex items-center justify-center gap-2.5">
        <span className="h-2 w-2 rounded-full bg-white/42" />
        <span className="h-2 w-2 rounded-full bg-white" />
        <span className="h-2 w-2 rounded-full bg-white/42" />
      </div>
    </div>
  );
};

export default DashboardHero;
