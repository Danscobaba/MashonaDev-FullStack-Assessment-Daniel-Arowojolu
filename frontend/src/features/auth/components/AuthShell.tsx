import type { ReactNode } from 'react';

type AuthShellProps = {
  children: ReactNode;
  description: ReactNode;
  panelDescription: string;
  panelTitle: string;
  title: string;
};

const AuthShell = ({
  children,
  description,
  panelDescription,
  panelTitle,
  title,
}: AuthShellProps) => {
  return (
    // <div className="flex justify-center items-center h-screen">
    <div className="grid w-full h-screen  bg-white lg:grid-cols-2 mx-auto">
      <section className="flex items-center px-4 py-10 sm:px-6 lg:px-10 xl:px-16">
        <div className="mx-auto w-full max-w-125">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold leading-tight tracking-[-0.03em] text-ink-800">
              {title}
            </h1>
            <div className="text-sm leading-7 text-ink-300">
              {description}
            </div>
          </div>

          <div className="mt-9">
            {children}
          </div>
        </div>
      </section>

      <aside className="relative hidden overflow-hidden bg-brand-500 lg:block ">
        <div className="absolute h-full inset-0 bg-[rgba(0,0,0,0.2)]">
          <div className="absolute bottom-10 left-0 w-full p-5 sm:p-8">
            <h2 className="text-2xl max-w-100 font-semibold leading-tight tracking-[-0.03em] text-white">
              {panelTitle}
            </h2>
            <p className="mt-2 text-lg leading-7 max-w-lg text-white/75">
              {panelDescription}
            </p>
          </div>
        </div>
        <div className="h-[85dvh] w-full bg-[url(/images/World_map.png)] bg-no-repeat bg-center bg-cover"></div>


      </aside>
    </div>

    // </div>
  );
};

export default AuthShell;
