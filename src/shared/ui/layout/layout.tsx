import { ComponentType, FC } from "react";
import { Header } from "./header";

export const withLayout = (Page: ComponentType) => {
  const WithLayout: FC = (pageProps) => (
    <div className={"flex flex-1 min-w-full h-screen justify-center smooth-corners pt-10 pb-10 "}>
      <div className="flex flex-1 flex-col gap-y-[40px] mx-auto w-full max-w-[1200px]">
        <Header />
        <Page {...pageProps} />
      </div>
    </div>
  );

  return WithLayout;
};

