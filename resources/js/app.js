import Swal from "sweetalert2";
import "./bootstrap";

import "bootstrap";

let checkBtn = document.getElementById("checkBtn");
let modalControl = document.getElementById("modalControl");

modalControl.addEventListener("click", () => {
    console.log("hello world");
    let modal = new bootstrap.Modal(document.getElementById("exampleModal"));
    modal.show();
});

checkBtn.addEventListener("click", () => {
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
    }).then((result) => {
        if (result.isConfirmed) {
            console.log(true);
            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
                didOpen: (toast) => {
                    toast.onmouseenter = Swal.stopTimer;
                    toast.onmouseleave = Swal.resumeTimer;
                },
            });
            Toast.fire({
                icon: "success",
                title: "Signed in successfully",
            });
        } else {
            console.log(false);
        }
    });
});
