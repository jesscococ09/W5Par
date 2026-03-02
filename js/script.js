let zip_element = document.querySelector("#zipcode");

zip_element.addEventListener("change", display_city);
document.querySelector("#password").addEventListener("click", passowrd_suggestion);
document.querySelector("#user-id").addEventListener("input", user_availability);
document.querySelector("#state").addEventListener("change", display_counties);
document.querySelector("#submit-btn").addEventListener("click", submit);
document.querySelector("#password-confirm").addEventListener("input", confirm_password);

function confirm_password(){
    let password = document.querySelector("#password").value;
    let password_confirm = document.querySelector("#password-confirm").value;
    let warning = document.querySelector("#password-not-match-text");
    if (password !== password_confirm) {
        warning.textContent = " Retype Password";
        warning.style.color = "red";
        warning.style.display = "inline";
    } else {
        warning.style.display = "none";
    }
}

async function user_availability(){
    let user_length= document.querySelector("#user-id").value.length;
    if (user_length < 3) {
        let user_availability = document.querySelector("#user-availability");
        user_availability.textContent = "Username must be at least 3 characters long.";
        user_availability.style.color = "red";
        return;
    }
    let user_availability = document.querySelector("#user-availability");
    let username = document.querySelector("#user-id").value;
    let url = "https://csumb.space/api/usernamesAPI.php?username=" + username;
    const response = await fetch(url);
    const data = await response.json();
    if(data.available){
        user_availability.textContent = "Username is available!";
        user_availability.style.color = "green";

    } else {
        user_availability.textContent = "Username is not available.";
        user_availability.style.color = "red";
    }
}

async function passowrd_suggestion(){
    let url = "https://csumb.space/api/suggestedPassword.php?length=8";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error accessing API endpoint")
        }
        const data = await response.json();
        document.querySelector("#password-text").textContent = data.password;
    } catch (err) {
        if (err instanceof TypeError) {
            alert("Error accessing API endpoint (network failure)");
        } else {
            alert(err.message);
        }
    }
}

async function display_city() {
    let zipcode = zip_element.value;
    let zip_error = document.querySelector("#zip-error");
    zip_error.textContent = "";
    if (
        zipcode.length !== 5 ||
        isNaN(zipcode) ||
        zipcode.includes(" ") ||
        zipcode.includes("-") ||
        zipcode === "00000" ||
        zipcode === "99999" ||
        zipcode === "98765"
    ) {
        zip_error.textContent = " Invalid zip code.";
        zip_error.style.color = "red";
        return;
    }
    let url = "https://csumb.space/api/cityInfoAPI.php?zip=" + zipcode;
    let response = await fetch(url);
    let data = await response.json();
    if (!data.city) {
        zip_error.textContent = " Zip code not found.";
        zip_error.style.color = "red";
        return;
    }
    document.querySelector("#city-text").textContent = data.city;
    document.querySelector("#latitude-text").textContent = data.latitude;
    document.querySelector("#longitude-text").textContent = data.longitude;
}

display_states();
async function display_states(){
    let url = "https://csumb.space/api/allStatesAPI.php"
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error accessing API endpoint")
        }
        const data = await response.json();

        // FIX: ensure placeholder stays at top
        let stateSelect = document.querySelector("#state");
        stateSelect.innerHTML = '<option value="">Select a state</option>';

        for (let i of data) {
            let option_el = document.createElement("option");
            option_el.textContent = i.state;
            option_el.value = i.usps;
            stateSelect.append(option_el);
        }
    } catch (err) {
        if (err instanceof TypeError) {
            alert("Error accessing API endpoint (network failure)");
        } else {
            alert(err.message);
        }
    }
}

async function display_counties(){
    let test = document.querySelector("#state").value;
    console.log(test);
    let url = "https://csumb.space/api/countyListAPI.php?state=" + document.querySelector("#state").value;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error accessing API endpoint")
        }
        const data = await response.json();
        document.querySelector("#county").textContent = "";
        for (let i of data) {
            let option_el = document.createElement("option");
            option_el.textContent = i.county;
            option_el.value = i.county;

            document.querySelector("#county").append(option_el);
        }
    } catch (err) {
        if (err instanceof TypeError) {
            alert("Error accessing API endpoint (network failure)");
        } else {
            alert(err.message);
        }
    }
}

function submit(e) {
    e.preventDefault();

    let username = document.querySelector("#user-id").value;
    let password = document.querySelector("#password").value;
    let password_confirm = document.querySelector("#password-confirm").value;

    let user_msg = document.querySelector("#user-availability");
    let pass_msg = document.querySelector("#password-warning");
    let match_msg = document.querySelector("#password-not-match-text");

    if (username.length < 3) {
        user_msg.textContent = "Username must be at least 3 characters long.";
        user_msg.style.color = "red";
    }

    if (password.length < 6) {
        pass_msg.textContent = "Password must be at least 6 characters long.";
        pass_msg.style.color = "red";
        pass_msg.style.display = "inline";
    } else {
        pass_msg.style.display = "none";
    }

    if (password !== password_confirm) {
        match_msg.textContent = "Passwords do not match.";
        match_msg.style.color = "red";
    } else {
        match_msg.textContent = "";
    }
}