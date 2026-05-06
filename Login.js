document.addEventListener("DOMContentLoaded", function () {
    const usernameInput = document.getElementById("Email_Id");
    const pass = document.getElementById("Password");
    const buttons = document.getElementById("button");



    function validation(username, password) {
        if (username, password.trim() == '') {
            
            // username.innerHTML=`<p>Username and Password should not be empty</p>`
           
            alert("Username and Password  should not be empty");
            return false;
        }

        const regex = /^[a-zA-z0-9_-]{1,15}$/;
        const isMatching = regex.test(username, password);



        if (!isMatching) {
            alert("Invalid Username and Password");
        }
        return isMatching;
    }




    buttons.addEventListener('click', function () {
        const username = usernameInput.value;
        const password = pass.value;
        alert("Login Successfull");
        console.log("Username:-", username);
        console.log("Password:-", password);
        validation(username, password);
    })



})




