
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.10
    }
);

sections.forEach((section) => {
    observer.observe(section);
});

console.log("Welcome to Sujana's Portfolio!");
