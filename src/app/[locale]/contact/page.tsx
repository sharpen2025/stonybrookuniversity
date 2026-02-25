import { Metadata } from "next";
import { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { contactData } from "./_constants";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ContactPage" });

  return {
    title: t("title"),
  };
}

export default async function ContactPage() {
  const t = await getTranslations("ContactPage");

  return (
    <div className="font-bitter">
      {/* Hero section */}
      <div className="relative bg-[url(/images/contact/1.jpg)] bg-no-repeat bg-size-[100%] bg-center">
        <Image
          src="/images/contact/1.jpg"
          alt="about-masthead"
          width={1920}
          height={1080}
          className="w-full block"
        />

        <div className="p-[0.7rem_2rem] md:p-[2rem_10.625rem] border-x-4 border-t-4 md:border-x-12 md:border-t-12 border-b-0 hidden md:block z-10 absolute left-1/2 bottom-0 -translate-x-1/2 bg-[#00000080] border-white">
          <h1 className="text-[2rem] md:text-[3rem] leading-[1em] font-bold text-white whitespace-nowrap">
            {t("Hero_Title")}
          </h1>
        </div>
      </div>

      {/* Contact section */}
      <div className="p-[2rem_0_3rem] md:p-[70px_0_170px] bg-white">
        <div className="w-full md:w-[90%] xl:w-full xl:max-w-[1170px] m-auto p-[0_1rem]">
          <div className="flex flex-col md:flex-row gap-8 md:gap-[150px] justify-center">
            {contactData.map(({ title, tel, email, kakaotalk }) => (
              <div key={title}>
                <h3 className="text-[22px] leading-[1em] font-semibold mb-[25px] text-primary-text-color">
                  {t(title)}
                </h3>

                <p className="text-lg font-semibold">{`${t(tel.key)}: ${
                  tel.value
                }`}</p>

                <p className="mt-[12px] text-lg font-semibold">
                  {`${t(email.key)}:`}&nbsp;
                  <a
                    className="cursor-pointer outline-0 no-underline text-main-bg-color"
                    href={`mailto:${email.value}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {email.value}
                  </a>
                </p>

                {kakaotalk?.key && kakaotalk.value && (
                  <p className="text-lg font-semibold mt-[12px]">{`${t(
                    kakaotalk.key,
                  )}: ${kakaotalk.value}`}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
