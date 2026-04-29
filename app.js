
let dataEmail = "ahmedsheikh2081@gmail.com";
let dataPassword = "ahmed888";

function loginhandler() {
    let userEmail = document.getElementById("userEmail").value.toLowerCase().trim();
    let userPassword = document.getElementById("userPassword").value.trim();

    if (userEmail == "" || userPassword == "") {
        Swal.fire({
            icon: "warning",
            title: "Empty Fields",
            text: "Please fill all fields before logging in!",
        });
    }

    else if (userEmail != dataEmail || userPassword != dataPassword)
        Swal.fire({
            icon: "error",
            title: "Please enter a valid email and password",
        });

    else {
        Swal.fire({
            title: "Login-successfully",
            icon: "success",
            draggable: true
        }).then(
            window.location.href = "dachboard.html"
        )
    }

}       