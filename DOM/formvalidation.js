function validFname() {
    const Fname = document.getElementById('firstname').value
    //cheaking if firstName is empty
    if (Fname == '') {
        displayMsg('Firstname is required', 'fnamemsg', 'red')
        return false
    }
    //cheaking if firstname has more than 2 letters
    else if (Fname.length <= 2) {
        displayMsg('First name must contain more than 2 letters', 'fnamemsg', 'red')
        return false
    }
    //cheaking if firstname contains only letters
    else if (!Fname.match(/^[A-Za-z]+$/)) {
        displayMsg('Firstname must not contain special character', 'fnamemsg', 'red')
        return false
    }

    else {
        displayMsg('FirstName is valid', 'fnamemsg', 'green')
        return true
    }
}

//lastname validation
function validLname() {
    const Lname = document.getElementById('Lastname').value
    //cheaking if lastName is empty
    if (Lname == '') {
        displayMsg('Lastname is required', 'Lnamemsg', 'red')
        return false
    }
    //cheaking if lastname has more than 2 letters
    else if (Lname.length <= 2) {
        displayMsg('First name must contain more than 2 letters', 'Lnamemsg', 'red')
        return false
    }
    //cheaking if lastname contains only letters
    else if (!Lname.match(/^[A-Za-z]+$/)) {
        displayMsg('Lastname must not contain special character', 'Lnamemsg', 'red')
        return false
    }

    else {
        displayMsg('LastName is valid', 'Lnamemsg', 'green')
        return true
    }
}

// email validation
function validEmail() {
    const email = document.getElementById('email').value
    //cheaking if email is empty
    if (email == '') {
        displayMsg('Email is required', 'emailmsg', 'red')
        return false
    }
    else if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        displayMsg('Email is not valid', 'emailmsg', 'red')
        return false
    }
    else {
        displayMsg('Email is valid', 'emailmsg', 'green')
        return true
    }
}

//password validation
function validPassword() {
    let pass = document.getElementById('password').value
    //cheaking if email is empty
    if (pass == '') {
        displayMsg('Password is required', 'passwordmsg', 'red')
        return false
    }
    else if (pass.length < 8) {
        displayMsg(' Password must contain more than 8 letters', 'passwordmsg', 'red')
        return false
    }
    else if (!pass.match(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)) {
        displayMsg('Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character', 'passwordmsg', 'red')
        return false
    }
    else {
        displayMsg('Password is valid', 'passwordmsg', 'green')
        return true
    }
}
//confirm password validation
function validcPassword() {
    let pass = document.getElementById('password').value
    let cpass = document.getElementById('cpassword').value
    if (cpass == '') {
        displayMsg('confirm Password is required', 'cpasswordmsg', 'red')
        return false
    }
    else if (!(pass == cpass)) {
        displayMsg(' Password is  match', 'cpasswordmsg', 'red')
        return false
    }
    else {
        displayMsg('Password is matched', 'cpasswordmsg', 'green')
        return true
    }
}

//display message function
function displayMsg(msg, id, color) {
    document.getElementById(id).innerText = msg
    document.getElementById(id).style.color = color
}