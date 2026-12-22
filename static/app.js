
document.addEventListener("DOMContentLoaded", () => {

    // ICONS
    if (window.lucide) {
        lucide.createIcons();
    }

    // PEOPLE SEARCH
    const searchInput = document.getElementById("peopleSearch");
    const peopleCards = document.querySelectorAll(".person-card");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const query = searchInput.value.toLowerCase();

            peopleCards.forEach(card => {
                const text = card.innerText.toLowerCase();

                card.style.display =
                    text.includes(query) ? "" : "none";
            });
        });
    }

    // SIDEBAR ACTIVE NAVIGATION
    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        rootMargin: "-20% 0px -65% 0px"
    });

    sections.forEach(section => observer.observe(section));

    // READ SERVER-RENDERED DATA
    const chartElement = document.getElementById("chart-data");

    if (!chartElement || !window.Chart) return;

    const chartData = JSON.parse(chartElement.textContent);

    Chart.defaults.color = "#91a1bb";
    Chart.defaults.font.family = "Inter";

    // DEMOGRAPHIC CHART
    const demographicCanvas =
        document.getElementById("demographicChart");

    if (demographicCanvas) {
        new Chart(demographicCanvas, {
            type: "doughnut",

            data: {
                labels: chartData.demographics.map(
                    item => item.segment
                ),

                datasets: [{
                    data: chartData.demographics.map(
                        item => item.percentage
                    ),
                    borderWidth: 2,
                    borderColor: "#141e32"
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        });
    }

    // METRICS CHART
    const metricsCanvas =
        document.getElementById("metricsChart");

    if (metricsCanvas) {
        const selectedMetrics = chartData.metrics.filter(
            item => [
                "Learners taught",
                "Learners placed in tech roles",
                "Hiring companies",
                "Learner countries"
            ].includes(item.name)
        );

        new Chart(metricsCanvas, {
            type: "bar",

            data: {
                labels: selectedMetrics.map(
                    item => item.name
                ),

                datasets: [{
                    label: "Reported value",
                    data: selectedMetrics.map(
                        item => item.value
                    ),
                    borderRadius: 7
                }]
            },

            options: {
                indexAxis: "y",
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: false
                    }
                },

                scales: {
                    x: {
                        beginAtZero: true,
                        grid: {
                            color: "#27344b"
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

});
