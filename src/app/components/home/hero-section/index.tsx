import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const socialIcon = [
    {
      img: "/images/icon/linkedin.png",
      href: "https://www.linkedin.com/in/asimonjacob",
      icon: "LinkedIn",
      external: true,
    },
    {
      img: "/images/icon/github1.svg",
      href: "https://github.com/SimonJacobDev",
      icon: "GitHub",
      external: true,
    },
    {
      img: "/images/icon/email.svg",
      href: "mailto:asimonjacob@gmail.com",
      icon: "Email",
      external: false,
    },
  ];

  return (
    <section>
      <div className="container">
        <div>
          {/* Banner */}
          <div className="w-full h-72">
            <Image
              src="/images/hero-sec/banner-bg-img.png"
              alt="banner-img"
              width={1080}
              height={267}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="border-x border-primary/10">
            <div className="relative flex flex-col xs:flex-row items-center xs:items-start justify-center xs:justify-between max-w-3xl mx-auto gap-10 xs:gap-3 px-4 sm:px-7 pt-22 pb-8 sm:pb-12">

              {/* Profile Image */}
              <div className="absolute top-0 -translate-y-1/2">
                <div className="w-[145px] h-[145px] rounded-full overflow-hidden border-4 border-white">
                  <Image
                    src="/images/hero-sec/user-img.jpg"
                    alt="Simon Jacob"
                    width={145}
                    height={145}
                    className="object-cover w-full h-full object-[50%_20%]"
                  />
                </div>
                <span className="absolute bottom-2.5 right-5 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
              </div>

              {/* Name & Role */}
              <div className="flex flex-col gap-2 sm:gap-3 items-center text-center xs:items-start">
                <h1>Simon Jacob</h1>
                <p className="text-violet-700 font-normal">
                  Full Stack Web Developer
                </p>
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/icon/map-icon.svg"
                    alt="map-icon"
                    width={20}
                    height={20}
                  />
                  <p className="text-primary">Chennai, India</p>
                </div>
              </div>

              {/* Social + CTA */}
              <div className="flex flex-col md:flex-row items-center gap-4">

                {/* Social Icons */}
                <div className="flex items-center gap-2">
                  {socialIcon.map((value, index) => (
                    <Link
                      key={index}
                      href={value.href}
                      {...(value.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="w-10 h-10 flex items-center justify-center hover:bg-primary/5 border border-primary/10 rounded-full"
                    >
                      <Image
                        src={value.img}
                        alt={value.icon}
                        width={22}
                        height={22}
                        className="object-contain"
                      />
                    </Link>
                  ))}
                </div>

                {/* CTA */}
                <Button asChild className="h-auto rounded-full p-0.5!">
                  <Link
                    href="mailto:asimonjacob@gmail.com"
                    className="inline-block p-0.5 rounded-full bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)]"
                  >
                    <span className="flex items-center gap-3 bg-primary hover:bg-[linear-gradient(96.09deg,_#9282F8_12.17%,_#F3CA4D_90.71%)] py-2.5 px-5 rounded-full">
                      <Image
                        src="/images/icon/spark-icon.svg"
                        alt="spark-icon"
                        width={14}
                        height={14}
                      />
                      <span className="text-sm sm:text-base font-semibold text-white">
                        Get in touch
                      </span>
                    </span>
                  </Link>
                </Button>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
