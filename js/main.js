
const pages = {
    home: {
        title: "Welcome to MIRROR LAB",
        eyebrow: "MATHEMATICAL LABORATORY",
        description: "Jelajahi dunia matematika melalui pengalaman belajar interaktif. Temukan konsep refleksi, lakukan eksperimen, dan pecahkan berbagai tantangan!"
    },

    introduction: {
        title: "Introduction",
        eyebrow: "WELCOME, YOUNG SCIENTIST",
        description: "Kenali dunia MIRROR LAB dan temukan bagaimana pencerminan hadir dalam kehidupan sehari-hari."
    },

    learning: {
        title: "Learning Center",
        eyebrow: "LEARN THE CONCEPT",
        description: "Pelajari konsep transformasi geometri, khususnya refleksi pada bidang koordinat Kartesius."
    },

    simulator: {
        title: "Mirror Simulator",
        eyebrow: "INTERACTIVE MATHEMATICS",
        description: "Amati bagaimana titik dan bangun geometri berubah ketika dicerminkan."
    },

    experiment: {
        title: "Experiment Lab",
        eyebrow: "LET'S EXPERIMENT",
        description: "Lakukan percobaan matematika dan amati hubungan objek dengan bayangan hasil pencerminan."
    },

    discovery: {
        title: "Discovery Hall",
        eyebrow: "DISCOVER THE PATTERN",
        description: "Temukan pola perubahan koordinat dan rumus refleksi melalui kegiatan pengamatan."
    },

    challenge: {
        title: "Challenge Arena",
        eyebrow: "TEST YOUR KNOWLEDGE",
        description: "Selesaikan berbagai tantangan refleksi untuk menguji pemahamanmu."
    },

    evaluation: {
        title: "Evaluation Center",
        eyebrow: "CHECK YOUR UNDERSTANDING",
        description: "Uji pemahamanmu mengenai konsep dan penerapan refleksi."
    },

    progress: {
        title: "My Progress",
        eyebrow: "YOUR LEARNING JOURNEY",
        description: "Pantau perkembangan belajar dan pencapaianmu di MIRROR LAB."
    }
};

const navigation = [
    { id: "home", label: "Home", url: "index.html" },
    { id: "introduction", label: "Introduction", url: "introduction.html" },
    { id: "learning", label: "Learning", url: "learning.html" },
    { id: "simulator", label: "Simulator", url: "simulator.html" },
    { id: "experiment", label: "Experiment", url: "experiment.html" },
    { id: "discovery", label: "Discovery", url: "discovery.html" },
    { id: "challenge", label: "Challenge", url: "challenge.html" },
    { id: "evaluation", label: "Evaluation", url: "evaluation.html" },
    { id: "progress", label: "Progress", url: "progress.html" }
];

const features = [
    {
        icon: "📚",
        title: "Learning Center",
        description: "Pelajari konsep dan sifat-sifat pencerminan.",
        url: "learning.html"
    },
    {
        icon: "🪞",
        title: "Mirror Simulator",
        description: "Coba cerminkan titik dan bangun geometri.",
        url: "simulator.html"
    },
    {
        icon: "🧪",
        title: "Experiment Lab",
        description: "Lakukan eksperimen matematika.",
        url: "experiment.html"
    },
    {
        icon: "🔎",
        title: "Discovery Hall",
        description: "Temukan sendiri aturan pencerminan.",
        url: "discovery.html"
    },
    {
        icon: "🏆",
        title: "Challenge Arena",
        description: "Selesaikan berbagai tantangan.",
        url: "challenge.html"
    },
    {
        icon: "📊",
        title: "Progress Center",
        description: "Lihat perkembangan belajarmu.",
        url: "progress.html"
    }
];

const currentPage = document.body.dataset.page || "home";
const page = pages[currentPage] || pages.home;

function renderNavbar() {
    return `
        <header class="navbar">
            <a href="index.html" class="logo">
                🪞 MIRROR LAB
            </a>

            <nav class="nav-links">
                ${navigation.map(item => `
                    <a href="${item.url}"
                       class="${currentPage === item.id ? "active" : ""}">
                       ${item.label}
                    </a>
                `).join("")}
            </nav>
        </header>
    `;
}

function renderHome() {
    return `
        <main class="container">

            <section class="hero">
                <div class="hero-grid">

                    <div>
                        <p class="eyebrow">${page.eyebrow}</p>

                        <h1>
                            Explore the World of
                            <span>Mathematics!</span>
                        </h1>

                        <p class="description">
                            ${page.description}
                        </p>

                        <a href="introduction.html" class="primary-btn">
                            Start Exploring →
                        </a>
                    </div>

                    <div class="world-preview">
                        <div>
                            <div class="big-icon">🏫</div>
                            <h2>Welcome to MIRROR LAB</h2>
                            <p>3D Laboratory World Coming Soon!</p>
                        </div>
                    </div>

                </div>
            </section>

            <section>
                <div class="section-heading">
                    <p class="eyebrow">YOUR DESTINATIONS</p>
                    <h2>Explore the Laboratory</h2>
                    <p class="description">
                        Pilih area yang ingin kamu kunjungi.
                    </p>
                </div>

                <div class="feature-grid">
                    ${features.map(item => `
                        <a href="${item.url}" class="feature-card">
                            <div class="feature-icon">${item.icon}</div>
                            <h3>${item.title}</h3>
                            <p>${item.description}</p>
                        </a>
                    `).join("")}
                </div>
            </section>

        </main>
    `;
}

function renderContentPage() {
    return `
        <main class="container page-content">

            <p class="eyebrow">${page.eyebrow}</p>
            <h1 class="page-title">${page.title}</h1>
            <p class="description">${page.description}</p>

            <section class="content-card">
                <h2>Welcome, Young Scientist! 👩‍🔬</h2>

                <p class="description">
                    Area ini merupakan bagian dari perjalanan
                    belajar di MIRROR LAB. Materi dan fitur
                    interaktif akan segera dikembangkan.
                </p>

                <div class="coming-soon">
                    <div class="big-icon">✨</div>
                    <h3>Something Exciting is Coming!</h3>
                    <p>Area ini sedang dipersiapkan.</p>
                </div>

                <a href="index.html" class="primary-btn">
                    ← Back to Laboratory
                </a>
            </section>

        </main>
    `;
}

function renderFooter() {
    return `
        <footer class="footer">
            <p>© 2026 MIRROR LAB</p>
            <p>Discover • Explore • Experiment</p>
        </footer>
    `;
}

const app = document.getElementById("app");

app.innerHTML = `
    ${renderNavbar()}
    ${currentPage === "home" ? renderHome() : renderContentPage()}
    ${renderFooter()}
`;

console.log("MIRROR LAB berhasil dimuat!");
