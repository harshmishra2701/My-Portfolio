const ICONS = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

// [label, devicon path, true if the icon is black and needs inverting on the dark theme]
const skills = {
    "💻 Languages": [
        ["Python", "python/python-original"],
        ["JavaScript", "javascript/javascript-original"],
        ["TypeScript", "typescript/typescript-original"],
    ],
    "⚙️ Backend & Database": [
        ["FastAPI", "fastapi/fastapi-original"],
        ["Flask", "flask/flask-original", true],
        ["Node.js", "nodejs/nodejs-original"],
        ["Express", "express/express-original", true],
        ["PostgreSQL", "postgresql/postgresql-original"],
        ["Supabase", "supabase/supabase-original"],
    ],
    "📱 Frontend & Mobile": [
        ["HTML", "html5/html5-original"],
        ["CSS", "css3/css3-original"],
        ["React", "react/react-original"],
        ["React Native (Expo)", "expo/expo-original", true],
        ["Next.js", "nextjs/nextjs-original", true],
        ["Tailwind CSS", "tailwindcss/tailwindcss-original"],
    ],
    "🛠️ Tools & Deployment": [
        ["Git", "git/git-original"],
        ["GitHub", "github/github-original", true],
        ["Postman", "postman/postman-original"],
        ["VS Code", "vscode/vscode-original"],
        ["Netlify", "netlify/netlify-original"],
    ],
};

const skillCard = ([name, icon, invert]) => `
    <div class="skill"><img src="${ICONS}/${icon}.svg" alt=""${invert ? ' class="invert"' : ""}><span>${name}</span></div>`;

const skillCategory = ([title, items]) => `
    <div class="skills-category">
        <h3>${title}</h3>
        <div class="skills-grid">${items.map(skillCard).join("")}</div>
    </div>`;

export default function About() {
    const el = document.createElement("section");
    el.id = "about";

    el.innerHTML = `
        <h2>About Me</h2>

        <div class="about-text">
            <p>
                I’m Harsh Mishra, a software developer. I build backend systems, websites and mobile apps, mainly with Python, FastAPI, Node.js, React Native and PostgreSQL (Supabase).
            </p>
            <p>
                As a freelancer, I’ve built two sports booking apps, Dr Joos &amp; Rudra and YoTurf, with live slots and Razorpay payments. Both are available on Google Play and the App Store. Another project is CivilAstra, a WhatsApp AI assistant that helps contractors track attendance, wages and expenses.
            </p>
            <p>
                I also interned at Recursive Zero, where I developed backend APIs with FastAPI and used caching to improve their performance. I’m currently pursuing my Master of Computer Applications (MCA) at IPS Academy.
            </p>
        </div>

        <div class="skills-section">
            <h2>Skills</h2>
            ${Object.entries(skills).map(skillCategory).join("")}
            <p><strong>Also work with:</strong> SQL, REST APIs, Razorpay, Fast2SMS, 2Factor, OpenAI, n8n, Render, mypy and ruff.</p>
        </div>
    `;

    return el;
}
