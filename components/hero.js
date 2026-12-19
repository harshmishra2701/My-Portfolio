export default function Hero() {
    const el = document.createElement("section");
    el.id = "home";
    el.className = "hero";

    el.innerHTML = `
        <img src="./own.png" alt="Profile Picture">
        <div class="hero-text">
            <h2>
                I am 
                <span>
                    <span>Harsh</span>
                    <span>a Software Developer</span>
                    <span>a Backend Developer</span>
                    <span>an App Developer</span>
                </span>
            </h2>

            <h2>Welcome to My Portfolio 👋</h2>

            <p>
                Hi, I'm <strong>Harsh</strong> — a software developer who builds backend systems, web and mobile applications. I’ve shipped booking apps with live payments, a WhatsApp AI assistant and a URL shortener. Explore my portfolio to learn more about my work!
            </p>

            <a href="Harsh_Mishra_Resume.pdf" download class="resume-btn">
                <i class="fa-solid fa-file"></i> Download Resume
            </a>
        </div>
    `;

    return el;
}
