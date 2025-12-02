import { cn } from "@/lib/utils";
import { Link } from "@/src/i18n/navigation";
import Image from "next/image";

interface Props {
  handleToggleMobileMenu: () => void;
  isMobileMenuOpen: boolean;
}

export default function LayoutHeader({
  handleToggleMobileMenu,
  isMobileMenuOpen,
}: Props) {
  return (
    <header className="p-[0.5rem_0.7rem] md:p-0 h-auto bg-cover md:h-[90px] lg:h-[128px] flex items-center bg-[url(/images/header/1.png)] bg-no-repeat bg-center relative md:static">
      <div className="md:m-auto w-full md:w-[90%] xl:w-[1170px]">
        <div className="relative w-[260px] md:w-[320px]">
          <Link href="/">
            <Image
              src="/images/header/logo.png"
              width={320}
              height={80}
              className="w-full h-auto object-contain"
              alt="logo"
              sizes="(max-width: 768px) 260px, (min-width: 769px) 320px"
              priority
            />
          </Link>
        </div>

        <button
          onClick={handleToggleMobileMenu}
          className={cn(
            isMobileMenuOpen
              ? "bg-[url(/images/header/xmark-white.svg)] bg-[#080620]"
              : "bg-[url(/images/header/bars-white.svg)] bg-main-bg-color",
            "md:hidden md:bg-transparent z-35 absolute right-2 top-1/2 translate-y-[-50%] inline-block w-12 h-12 rounded-[4px] bg-no-repeat bg-center cursor-pointer"
          )}
        />
      </div>
    </header>
  );
}
