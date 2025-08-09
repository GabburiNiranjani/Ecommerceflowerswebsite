//search for the flowers funcationality
document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (event) {
      // Open search bar
      if (event.target.closest('.nav-search')) {
        document.querySelector('.search-bar')?.classList.add('search-bar-active');
      }
      // Close search bar
      else if (event.target.closest('.search-cancel')) {
        document.querySelector('.search-bar')?.classList.remove('search-bar-active');
      }
    });
  });
  //login and sign-up form funcationality
  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (event) {
        // Open login form
        if (event.target.closest('.nav-user') || event.target.closest('.already-account')) {
            const formElement = document.querySelector('.form');
            formElement.classList.add('login-active');
            formElement.classList.remove('sign-up-active');
        }
        // Open sign-up form
        else if (event.target.closest('.sign-up-btn')) {
            const formElement = document.querySelector('.form');
            formElement.classList.remove('login-active');
            formElement.classList.add('sign-up-active');
        }
        // Close form
        else if (event.target.closest('.form-cancel')) {
            const formElement = document.querySelector('.form');
            formElement.classList.remove('login-active');
            formElement.classList.remove('sign-up-active');
        }
    });
});
