//Bonus: script to trigger the toast
function showToast() {
            var toastEl = document.getElementById('submitToast');
            var toast = new bootstrap.Toast(toastEl);
            toast.show();
        }