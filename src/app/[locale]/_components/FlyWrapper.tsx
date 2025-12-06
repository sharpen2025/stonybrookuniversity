import { PropsWithChildren } from "react";

import Image from "next/image";

interface FlyWrapperProps {
  title: string;
  image: string;
}

const FlyWrapper = ({
  title,
  image,
  children,
}: PropsWithChildren<FlyWrapperProps>) => {
  return (
    <div className="font-bitter font-semibold">
      <div className="relative">
        <Image
          src={image}
          alt="banner"
          width={1920}
          height={1080}
          className="w-full block object-cover"
        />
      </div>

      <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto p-[2rem_0.7rem] md:p-[85px_0_140px]">
        <h2 className="text-[1.6rem] md:text-[2.25rem] leading-[1em] text-center mb-8">
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
};

export default FlyWrapper;
