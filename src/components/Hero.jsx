import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="hero">

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <p className="hero-tag">
                    👋 Welcome to my portfolio
                </p>

                <h1>
                    Geethika Gangireddy
                </h1>

                <h2>
                    Software Engineer | React Developer | Python Full Stack Developer
                </h2>

                <p className="hero-description">
                    Building scalable web applications, solving real-world problems,
                    and creating modern user experiences.
                </p>

                <div className="hero-buttons">

                    <a
                        href="/Geethika_Gangireddy_Software_Engineer_Resume.pdf"
                        download
                        className="btn"
                    >
                        Resume
                    </a>

                    <a
                        href="https://github.com/Geethika1612"
                        className="btn"
                        target="_blank"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/geethika-gangireddy-909532244"
                        className="btn"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                    </a>

                    <a


                        href="mailto:geethikagangireddy1612@gmail.com"
                        className="btn"
                    >
                        Contact
                    </a>


                </div>

            </motion.div>

        </section>
    );
}