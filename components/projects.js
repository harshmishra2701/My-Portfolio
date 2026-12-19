const projects = [
    {
        title: "Dr Joos &amp; Rudra Cricket Ground",
        image: "drjoos",
        logo: true,
        freelance: true,
        text: "A booking app for a cricket ground. Teams pick a daily slot, add extras and pay online, while the owners run the ground from their own panel.",
        features: [
            "Live slot availability for every date",
            "Find an opponent: book half a slot and split the cost",
            "Add balls, umpires or meals to a booking",
            "Pay a 50% advance or the full amount with Razorpay",
            "OTP login, plus an owner panel for walk-ins, pricing and revenue reports",
        ],
        tech: "React Native (Expo), TypeScript, Node.js, Express, Supabase, Razorpay, Fast2SMS, 2Factor",
        links: [
            ["fa-solid fa-globe", "Website", "https://drjooscricketground.com/"],
            ["fa-brands fa-google-play", "Google Play", "https://play.google.com/store/apps/details?id=com.drjoosrudra.booking"],
            ["fa-brands fa-apple", "App Store", "https://apps.apple.com/in/app/dr-joos-rudra/id6825793556"],
        ],
    },
    {
        image: "yoturf",
        logo: true,
        title: "YoTurf – Sports Turf Booking",
        freelance: true,
        text: "An app that lets players find and book nearby sports turfs, and gives turf owners one place to run their ground.",
        features: [
            "Real-time open slots, with photos and pricing",
            "UPI, card and net banking payments through Razorpay",
            "Instant confirmation with a QR entry pass",
            "OTP phone login and booking history",
            "Owner dashboard for slots, pricing, bookings and revenue",
        ],
        tech: "React 19, React Router 7, Tailwind CSS, TypeScript, Netlify",
        links: [
            ["fa-solid fa-globe", "Website", "https://yoturf.in/"],
            ["fa-brands fa-google-play", "Google Play", "https://play.google.com/store/apps/details?id=com.harshit2701.turfbookingmonorepo"],
            ["fa-brands fa-apple", "App Store", "https://apps.apple.com/app/id6805460981"],
        ],
    },
    {
        image: "civilastra",
        logo: true,
        title: "CivilAstra – WhatsApp AI Assistant",
        freelance: true,
        text: "An AI site assistant for construction contractors. Site staff send normal WhatsApp messages, and every record appears on the owner’s web dashboard.",
        features: [
            "Records attendance, wages, payments and expenses",
            "Files daily reports and tracks material requirements",
            "Reads photos of paper attendance sheets",
            "Understands Hindi, Hinglish, English, Marathi, Telugu and Tamil",
            "Dashboard by day, week or month, with CSV downloads",
        ],
        tech: "n8n, OpenAI, Supabase, Next.js",
        links: [["fa-solid fa-globe", "Website", "https://civilastra.com/"]],
    },
    {
        image: "tinyurl",
        title: "🔗 TinyURL – URL Shortener",
        text: "A URL shortening service that turns long links into short, easy-to-share ones.",
        features: [
            "Short link generation and redirection",
            "Link analytics and QR codes",
            "REST APIs, with caching for faster redirects",
        ],
        links: [["fa-solid fa-globe", "Website", "https://rzro.link/"]],
    },
];

const projectLink = ([icon, label, url]) =>
    `<a href="${url}" target="_blank" rel="noopener"><i class="${icon}"></i> ${label}</a>`;

const projectCard = ({ title, image, logo, freelance, text, features, tech, links }) => `
    <div class="project-card">
        <a href="${links[0][2]}" target="_blank" rel="noopener">
            <img class="project-image" src="./images/${image}.webp" alt="Screenshot of the ${title.replace(/^\W+/, "")} website" width="1120" height="630" loading="lazy">
        </a>
        <h3>${logo ? `<img class="project-logo" src="./images/${image}-logo.webp" alt=""> ` : ""}${title}${freelance ? ' <span class="tag">Freelance</span>' : ""}</h3>
        <p>${text}</p>
        <ul>${features.map((f) => `<li>${f}</li>`).join("")}</ul>
        ${tech ? `<p class="project-tech"><strong>Tech:</strong> ${tech}</p>` : ""}
        <div class="project-links">${links.map(projectLink).join("")}</div>
    </div>`;

export default function Projects() {
    const el = document.createElement("section");
    el.id = "projects";

    el.innerHTML = `
        <h2>My Projects</h2>
        <div class="project-grid">${projects.map(projectCard).join("")}</div>
    `;

    return el;
}
