import { Badge } from "@/components/ui/badge";

const AboutMe = () => {
    const servicesBedge = [
        "Full Stack Web Development",
        "MERN Stack",
        "React.js",
        "Node.js & Express.js",
        "REST API Development",
        "Responsive Web Design",
        "UI/UX with Tailwind CSS",
        "Database Design (SQL & MongoDB)",
        "API Integration",
        "Version Control (Git & GitHub)",
        "Deployment (Vercel & Netlify)"
    ];

    return (
        <section>
            <div className="container">
                <div className="border-x border-primary/10 bg-[url('/images/about-me/about-me-bg.svg')] bg-cover bg-center bg-no-repeat">
                    <div className="flex flex-col gap-9 sm:gap-12 max-w-3xl mx-auto px-4 sm:px-7 py-11 md:py-20">
                        
                        <div className="flex flex-col gap-4">
                            <p className="text-sm tracking-[2px] text-primary uppercase font-medium">
                                About Me
                            </p>

                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px]">
                                Hey, I’m <span className="font-semibold">Simon Jacob</span> — a 
                                <span className="bg-[linear-gradient(90deg,_rgba(243,202,77,0.4)_0%,_rgba(243,202,77,0.05)_100%)]">
                                    {" "}Full Stack Developer{" "}
                                </span>
                                focused on building scalable, real-world web applications.
                            </h2>

                            <h5 className="text-secondary font-normal">
                                Computer Science undergraduate with hands-on experience in MERN stack development,
                                internships in full-stack web applications, and published patents in AI-driven systems.
                            </h5>
                        </div>

                        <div className="flex flex-col gap-4">
                            <p className="text-sm text-primary uppercase font-medium">
                                What I Work With
                            </p>

                            <div className="flex flex-wrap gap-2 sm:gap-3">
                                {servicesBedge.map((value, index) => (
                                    <Badge
                                        variant="outline"
                                        key={index}
                                        className="py-1.5 px-3 rounded-lg"
                                    >
                                        <p className="text-xs sm:text-sm font-medium text-primary">
                                            {value}
                                        </p>
                                    </Badge>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
