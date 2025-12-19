document.addEventListener("DOMContentLoaded", () => {

    const deleteLinks = document.querySelectorAll('a[href^="/delete/"]');
    deleteLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const confirmDelete = confirm("Are you sure you want to delete this user? ");
            if (!confirmDelete) {
                e.preventDefault();
            }
        });
    });

  
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", () => {
            setTimeout(() => form.reset(), 100);
        });
    }

  
    const rows = document.querySelectorAll("table tr");
    rows.forEach((row, index) => {
        if (index % 2 === 0) {
            row.style.backgroundColor = "#2f2f4f"; 
        }
    });

});
