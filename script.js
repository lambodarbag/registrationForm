let form = document.querySelector('form');
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
    let formData = new FormData(form);
    let data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });

});