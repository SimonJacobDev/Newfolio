import Link from "next/link"

const Footer = () => {
    return (
        <footer className="-translate-y-[1px] bg-white border-t border-primary/10">
            <div className="container">
                <div className="border-x border-primary/10">
                    <div className="max-w-3xl mx-auto  gap-10 sm:gap-16 px-4 sm:px-7 py-4 md:py-7">
                        <p>
                            2026 © Designed & Developed by{" "}
                            <Link
                                href={"https://github.com/SimonJacobDev"}
                                target="_blank"
                                className="hover:text-primary"
                            >
                                Simon Jacob
                            </Link>{" "}
                            — All rights reserved
                        </p>
                        <p>
                    {" "}
                            <Link
                                href={"https://www.linkedin.com/in/asimonjacob"}
                                target="_blank"
                                className="hover:text-primary"
                            >
                                LinkedIn
                            </Link>{" "}
                            ·{" "}
                            <Link
                                href={"mailto:asimonjacob@gmail.com"}
                                className="hover:text-primary"
                            >
                                Email
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
