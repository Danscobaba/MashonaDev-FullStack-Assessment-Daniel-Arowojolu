type DashboardSectionPageProps = {
  description: string;
  title: string;
};

const DashboardSectionPage = ({
  description,
  title,
}: DashboardSectionPageProps) => {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-[#ececf3] bg-white px-4 py-5 sm:px-6 lg:px-8 xl:px-10">
        <h1 className="text-[20px] font-semibold tracking-[-0.03em] text-[#222222]">
          {title}
        </h1>
        <p className="mt-1 text-[11px] leading-5 text-[#a7adbb]">
          {description}
        </p>
      </header>

      <main className="bg-dashboard-950 px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
        <div className="rounded-[14px] bg-white p-6 shadow-[0_0_0_1px_rgba(233,236,244,0.85)] sm:p-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#7b89dc]">
            {title}
          </p>
          <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-[#222222]">
            This section is routed and ready.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#6c7385]">
            The dashboard navigation now points here correctly. You can replace
            this placeholder with the final screen whenever you are ready to
            build out the {title.toLowerCase()} experience.
          </p>
        </div>
      </main>
    </div>
  );
};

export default DashboardSectionPage;
