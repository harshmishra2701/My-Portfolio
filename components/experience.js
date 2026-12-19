export default function Experience() {
    const el = document.createElement("section");
    el.id = "experience";

    el.innerHTML = `
        <h2>Internship</h2>
        <div class="timeline">
            <div class="timeline-item">
                <div class="timeline-head">
                    <h3>Software Developer, <a href="https://recursivezero.com/" target="_blank" rel="noopener">Recursive Zero</a></h3>
                    <span>Oct 2025 – Mar 2026 · Remote</span>
                </div>
                <ul>
                    <li>Developed backend APIs using Python and FastAPI.</li>
                    <li>Implemented caching to improve API performance.</li>
                    <li>Worked with Git workflows and Agile development practices.</li>
                </ul>
            </div>
        </div>

        <h2>Education</h2>
        <div class="timeline">
            <div class="timeline-item">
                <div class="timeline-head">
                    <h3>Master of Computer Applications (MCA)</h3>
                    <span>2024 – Present</span>
                </div>
                <p><a href="https://ipsacademy.org/" target="_blank" rel="noopener">IPS Academy</a> · Expected 2027</p>
            </div>
            <div class="timeline-item">
                <div class="timeline-head">
                    <h3>Bachelor of Science in Computer Science</h3>
                    <span>2021 – 2024</span>
                </div>
                <p>Makhanlal Chaturvedi University · CGPA 7.54</p>
            </div>
            <div class="timeline-item">
                <div class="timeline-head">
                    <h3>Class 12th (MP Board)</h3>
                    <span>2020 – 2021</span>
                </div>
                <p>Royal Public H.S. School · 71%</p>
            </div>
        </div>

        <h2>Achievements</h2>
        <div class="project-links">
            <a href="https://www.linkedin.com/in/harsh-mishra-163695249/overlay/Certifications/1465263060/treasury/?profileId=ACoAAD2A05sB7m5YDIX2Zgei8Ka5B3AWrtwoV7I" target="_blank" rel="noopener"><i class="fa-solid fa-certificate"></i> Internship Certificate</a>
            <a href="https://www.hackerrank.com/profile/mishraharsh649" target="_blank" rel="noopener"><i class="fa-brands fa-hackerrank"></i> HackerRank Badges</a>
        </div>
    `;

    return el;
}
