let successMessage = document.getElementById("successMessage");
let errorMessage = document.getElementById("errorMessage");
let tipMessage = document.getElementById("tipMessage");
let email = document.getElementById("email");
let password = document.getElementById("password");

let user = "admin@admin";
let pass = "admin123";

function addLogin() {
  successMessage.innerHTML = "";
  errorMessage.innerHTML = "";
  tipMessage.innerHTML = "";

  const emailValue = email.value;
  const passwordValue = password.value;

  if (emailValue.trim() === "" || passwordValue.trim() === "") {
    alert("⚠️ Bütün xanaları doldurun!");
    return;
  }

  if (!emailValue.includes("@")) {
    return (tipMessage.innerHTML = `<div
      class="bg-blue-50 text-sm p-3 rounded-md flex flex-col gap-3 border border-blue-100 sm:items-center sm:flex-row dark:bg-blue-900/20 dark:border-blue-800/40"
      role="alert">
      <div class="flex items-center gap-2.5 text-blue-900 font-medium dark:text-blue-300">
         <svg xmlns="http://www.w3.org/2000/svg" class="size-[18px] fill-current overflow-visible" viewBox="0 0 330 330"
            aria-hidden="true">
            <path
               d="M165 0C74.019 0 0 74.02 0 165.001S74.019 330 165 330s165-74.018 165-164.999S255.981 0 165 0m0 300c-74.44 0-135-60.56-135-134.999S90.56 30 165 30s135 60.562 135 135.001S239.439 300 165 300"
               data-original="#000000" />
            <path
               d="M164.998 70c-11.026 0-19.996 8.976-19.996 20.009 0 11.023 8.97 19.991 19.996 19.991s19.996-8.968 19.996-19.991c0-11.033-8.97-20.009-19.996-20.009m.002 70c-8.284 0-15 6.716-15 15v90c0 8.284 6.716 15 15 15s15-6.716 15-15v-90c0-8.284-6.716-15-15-15"
               data-original="#000000" />
         </svg>
         <p>Info!</p>
      </div>
       <p class="text-red-900 dark:text-red-400">⚠️ Email düzgün formatda deyil!</p>
   </div>

</div>
     
   </div>`)((tipMessage.style.display = "block"));
  } else if (
    emailValue === user &&
    passwordValue == pass &&
    passwordValue.length > 7
  ) {
    (successMessage.innerHTML = `
        <div
      class="bg-green-50 text-sm p-3 rounded-md flex flex-col gap-3 border border-green-100 sm:items-center sm:flex-row dark:bg-green-900/20 dark:border-green-800/40"
      role="alert">
      <div class="flex items-center gap-2.5 text-green-900 font-medium dark:text-green-300">
         <svg xmlns="http://www.w3.org/2000/svg" class="size-[18px] fill-current overflow-visible" viewBox="0 0 330 330"
            aria-hidden="true">
            <path
               d="M165 0C74.019 0 0 74.019 0 165s74.019 165 165 165 165-74.019 165-165S255.981 0 165 0m0 300c-74.44 0-135-60.561-135-135S90.56 30 165 30s135 60.561 135 135-60.561 135-135 135"
               data-original="#000000" />
            <path
               d="m226.872 106.664-84.854 84.853-38.89-38.891c-5.857-5.857-15.355-5.858-21.213-.001-5.858 5.858-5.858 15.355 0 21.213l49.496 49.498a15 15 0 0 0 10.606 4.394h.001c3.978 0 7.793-1.581 10.606-4.393l95.461-95.459c5.858-5.858 5.858-15.355 0-21.213s-15.355-5.859-21.213-.001"
               data-original="#000000" />
         </svg>
         <p>Success!</p>
      </div>
      <p class="text-green-900 dark:text-green-400">✅ Uğurla daxil oldunuz!</p>
   </div>`)((successMessage.style.display = "block"));
  } else {
    (errorMessage.innerHTML = `<div
      class="bg-red-50 text-sm p-3 rounded-md flex flex-col gap-3 border border-red-100 sm:items-center sm:flex-row dark:bg-red-900/20 dark:border-red-800/40"
      role="alert">
      <div class="flex items-center gap-2.5 text-red-900 font-medium dark:text-red-300">
         <svg xmlns="http://www.w3.org/2000/svg" class="size-[18px] fill-current overflow-visible" viewBox="0 0 512 512"
            aria-hidden="true">
            <path
               d="M256 0C114.508 0 0 114.497 0 256c0 141.493 114.497 256 256 256 141.492 0 256-114.497 256-256C512 114.507 397.503 0 256 0m0 472c-119.384 0-216-96.607-216-216 0-119.385 96.607-216 216-216 119.384 0 216 96.607 216 216 0 119.385-96.607 216-216 216"
               data-original="#000000" />
            <path
               d="M343.586 315.302 284.284 256l59.302-59.302c7.81-7.81 7.811-20.473.001-28.284-7.812-7.811-20.475-7.81-28.284 0L256 227.716l-59.303-59.302c-7.809-7.811-20.474-7.811-28.284 0s-7.81 20.474.001 28.284L227.716 256l-59.302 59.302c-7.811 7.811-7.812 20.474-.001 28.284 7.813 7.812 20.476 7.809 28.284 0L256 284.284l59.303 59.302c7.808 7.81 20.473 7.811 28.284 0s7.81-20.474-.001-28.284"
               data-original="#000000" />
         </svg>
         <p>Error!</p>
      </div>
      <p class="text-red-900 dark:text-red-400">❌ Email və ya şifrə yanlışdır!</p>
   </div>`)(errorMessage.style.display = "block")
  }

  setTimeout(() => {
    successMessage.innerHTML = "";
    errorMessage.innerHTML = "";
    tipMessage.innerHTML = "";
    
    successMessage.style.display = "none"
    errorMessage.style.display = "none"
    tipMessage.style.display = "none"
    email.value = "";
    password.value = "";
  }, 3000);
}

function showPassword(){
   password.type === "password" ? password.type = "text" : password.type = "password"
}
