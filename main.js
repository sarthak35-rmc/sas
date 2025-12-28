document.addEventListener('DOMContentLoaded', () => {
    const complaintForm = document.getElementById('complaintForm');

    if (complaintForm) {
        complaintForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'success.html';
        });
    }
});