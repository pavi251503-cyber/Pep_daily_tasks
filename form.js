
document.getElementById("myForm").addEventListener("submit", function(e)) {
  let isValid = true;

  document.querySelectorAll(".error").forEach(el => el.innerText = "");
 
  let name = document.getElementById("name").value.trim();
  let password = document.getElementById("password").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let file = document.getElementById("file").files.length;

  if (name === "") {
    document.getElementById("nameError").innerText = "Name required";
    isValid = false;
  }

  if (password.length < 6) {
    document.getElementById("passwordError").innerText = "Min 6 characters";
    isValid = false;
  };

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Invalid email";
    isValid = false;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    document.getElementById("phoneError").innerText = "Enter 10 digit number";
    isValid = false;
  }

  let gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    document.getElementById("genderError").innerText = "Select gender";
    isValid = false;
  }


  let skills = document.querySelectorAll('input[name="skills"]:checked');
  if (skills.length === 0) {
    document.getElementById("skillError").innerText = "Select at least one skill";
    isValid = false;
  }

  if (file === 0) {
    document.getElementById("fileError").innerText = "Upload a file";
    isValid = false;
  }


  if (!isValid) {
    e.preventDefault();
  } else {
    alert("Form submitted successfully 🎉");
  }
}

