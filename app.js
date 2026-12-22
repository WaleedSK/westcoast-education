
"use strict";


//  SELECT HTML ELEMENTS



// Courses

const coursesContainer = document.querySelector("#coursesContainer");


// Booking Form

const bookingForm = document.querySelector("#bookingForm");

const studentName = document.querySelector("#studentName");

const studentEmail = document.querySelector("#studentEmail");

const selectedCourse = document.querySelector("#selectedCourse");

const billingAddress = document.querySelector("#billingAddress");

const mobileNumber = document.querySelector("#mobileNumber");

const bookingMessage = document.querySelector("#bookingMessage");

const bookingsContainer = document.querySelector("#bookingsContainer");


// Register Form

const registerForm = document.querySelector("#registerForm");

const registerName = document.querySelector("#registerName");

const registerEmail = document.querySelector("#registerEmail");

const registerPassword = document.querySelector("#registerPassword");

const confirmPassword = document.querySelector("#confirmPassword");

const registerMessage = document.querySelector("#registerMessage");


// Login Form 

const loginForm = document.querySelector("#loginForm");

const loginEmail = document.querySelector("#loginEmail");

const loginPassword = document.querySelector("#loginPassword");

const loginMessage = document.querySelector("#loginMessage");


// Logout Button 

//const logoutButton = document.querySelector("#logoutButton");

// Login / Logout Button
const authButton = document.querySelector("#authButton");


// Chat

const messagesContainer = document.querySelector("#messagesContainer");

const chatForm = document.querySelector("#chatForm");

const chatMessage = document.querySelector("#chatMessage");

const chatMessageStatus = document.querySelector("#chatMessageStatus");



// CREATE DATA ARRAYS


let courses = [];

let bookings = [];

let users = [];

let messages = [];

let teachers = [];

let currentUser = null;


// Update Login / Logout Button

function updateAuthButton() {

    if (!authButton) return;

    if (currentUser) {

        authButton.textContent = "Logout";

    } else {

        authButton.textContent = "Login";

    }

}

// Logout User

function logoutUser() {

    currentUser = null;

    localStorage.removeItem("westcoastCurrentUser");

    updateAuthButton();

    displayBookings();
    displayMessages();

}


// Login / Logout Button Event

if (authButton) {

    authButton.addEventListener("click", function () {

        if (currentUser) {

            logoutUser();

        } else {

            const loginSection =
                document.querySelector("#login");

            if (loginSection) {

                loginSection.scrollIntoView();

            }

        }

    });

}





//  LOAD DATA FROM LOCAL STORAGE


function loadData(key) {

    try {

        const savedData =
            localStorage.getItem(key);

        if (!savedData) {

            return [];

        }

        const data = JSON.parse(savedData);

        return Array.isArray(data) ? data : [];

    } catch (error) {

        console.error(
            "Error loading " + key,
            error
        );

        return [];

    }

}


// Load Courses

function loadCourses() {

    courses = loadData("westcoastCourses");

}


// Load Bookings

function loadBookings() {

    bookings = loadData("westcoastBookings");

}


// Load Users

function loadUsers() {

    users = loadData("westcoastUsers");

}


// Load Messages

function loadMessages() {

    messages = loadData("westcoastMessages");

}


// Load Teachers

function loadTeachers() {

    teachers = loadData("westcoastTeachers");

}



// SAVE DATA TO LOCAL STORAGE


// Save Bookings

function saveBookings() {

    localStorage.setItem(
        "westcoastBookings",
        JSON.stringify(bookings)
    );

}


// Save Users

function saveUsers() {

    localStorage.setItem(
        "westcoastUsers",
        JSON.stringify(users)
    );

}


// Save Messages

function saveMessages() {

    localStorage.setItem(
        "westcoastMessages",
        JSON.stringify(messages)
    );

}


// DISPLAY COURSES


function displayCourses() {

    if (!coursesContainer) {

        return;

    }


    // Clear Loading Message

    coursesContainer.innerHTML = "";


    // Check Available Courses

    if (courses.length === 0) {

        coursesContainer.innerHTML =
            '<p class="empty-message">No courses available yet.</p>';

        return;

    }


    // Loop  Courses

    courses.forEach(function (course) {

        // Course Card

        const card = document.createElement("div");
        card.classList.add("course-card");


        // Course Title

        const title = document.createElement("h3");
        title.textContent = course.title;


        // Course Number

        const number = document.createElement("p");
        number.textContent = "Course Number: " + course.number;


        // Course Description

        const description = document.createElement("p");
        description.textContent = course.description;


        // Course Duration

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + course.duration;


        // Course Cost

        const cost = document.createElement("p");
        cost.textContent = "Cost: " + course.cost;


        // Course Schedule

        const schedule = document.createElement("p");

        schedule.textContent = "Schedule: " + course.schedule;


        // Learning Method

        const method = document.createElement("p");
        method.textContent = "Learning Method: " + course.learningMethod;


        // Assigned Teacher

        const teacher = teachers.find(function (item) {

            return String(item.id) === String(course.teacherId);

        });


        const teacherInfo = document.createElement("p");
        teacherInfo.textContent = "Teacher: " + teacher.name


        // Booking Button

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Book This Course";
        button.classList.add("book-course");

        // Select Course When Button Is Clicked
        button.addEventListener("click", function () {
            if (selectedCourse) {
                selectedCourse.value = String(course.id);
            }
            const bookingSection = document.querySelector("#booking");
            if (bookingSection) {
                bookingSection.scrollIntoView();
            }
        });

        // Add Elements to Card

        card.append(title, number, description, duration, cost, schedule, method, teacherInfo, button);

        // Add Card to Courses Container

        coursesContainer.appendChild(card);

    });

}

//  BOOKING COURSE DROPDOWN

function populateBookingCourseDropdown() {

    if (!selectedCourse) {

        return;

    }

    selectedCourse.innerHTML = "";

    // Default Option
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select a course";
    selectedCourse.appendChild(defaultOption);

    // Add Available Courses

    courses.forEach(function (course) {

        const option = document.createElement("option");
        option.value = course.id;
        option.textContent = course.title;

        selectedCourse.appendChild(option);

    });

}

//  CREATE USER ACCOUNT

function createUser(name, email, password) {

    const user = {

        id: Date.now(),
        name: name,
        email: email,
        password: password,
        date: new Date().toLocaleDateString()

    };
    // Add User

    users.push(user);

    // Save Users

    saveUsers();


    return user;

}



// RESTORE CURRENT USER


function loadCurrentUser() {

    const savedUser = localStorage.getItem("westcoastCurrentUser");

    if (!savedUser) {

        currentUser = null;

        return;

    }


    try {

        const session = JSON.parse(savedUser);
        const user = users.find(function (item) {

            return item.id === session.id;

        });


        if (user) {

            currentUser = {

                id: user.id,
                name: user.name,
                email: user.email

            };

        } else {

            currentUser = null;

            localStorage.removeItem(
                "westcoastCurrentUser"
            );

        }

    } catch (error) {

        currentUser = null;

        localStorage.removeItem(
            "westcoastCurrentUser"
        );

        console.error(
            "Error restoring user:",
            error
        );

    }

}

// SAVE LOGIN SESSION

function loginUser(user) {

    currentUser = {

        id: user.id,
        name: user.name,
        email: user.email

    };


    localStorage.setItem(

        "westcoastCurrentUser",

        JSON.stringify(currentUser)

    );

    updateAuthButton();


    displayBookings();

    displayMessages();

}


// REGISTER FORM 


if (registerForm) {

    registerForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            // Get Values

            const name =registerName.value.trim();
            const email =registerEmail.value.trim().toLowerCase();
            const password =registerPassword.value;
            const confirm =confirmPassword.value;


            // Check Password Length

            if (password.length < 8) {

                registerMessage.textContent =
                    "Password must contain at least 8 characters!";

                return;

            }


            // Check Password Confirmation

            if (password !== confirm) {

                registerMessage.textContent =
                    "Passwords do not match!";

                return;

            }


            // Check Existing Email

            const existingUser =
                users.find(function (user) {

                    return user.email === email;

                });


            if (existingUser) {

                registerMessage.textContent =
                    "This email is already registered!";

                return;

            }


            // Create Account

            const newUser =
                createUser(name, email, password);


            // Automatically Login

            loginUser(newUser);


            // Success Message

            registerMessage.textContent =
                "Account created successfully! You are now logged in.";


            // Reset Form

            registerForm.reset();

        }
    );

}



//  USER LOGIN


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =loginEmail.value.trim().toLowerCase();
            const password =loginPassword.value;

            // Find User

            const user =users.find(function (item) {

                    return (
                        item.email === email &&
                        item.password === password
                    );

                });


            // Check User

            if (!user) {

                loginMessage.textContent =
                    "Invalid email or password!";

                return;

            }


            // Login

            loginUser(user);

            loginMessage.textContent ="Welcome " + user.name + "!";

            loginForm.reset();

        }
    );

}



//  USER LOGOUT


function logoutUser() {

    currentUser = null;


    localStorage.removeItem(
        "westcoastCurrentUser"
    );


    displayBookings();

    displayMessages();

}


/*if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        logoutUser
    );

}*/



//  CREATE BOOKING


function createBooking(
    name,
    email,
    courseId,
    address,
    phone
) {

    // Check Login

    if (!currentUser) {

        return false;

    }


    // Find Selected Course

    const course =
        courses.find(function (item) {

            return String(item.id) === String(courseId);

        });


    if (!course) {

        return false;

    }


    // Create Booking Object

    const booking = {

        id: Date.now(),
        name: name,
        email: email,
        courseId: course.id,
        course: course.title,
        address: address,
        phone: phone,
        userId: currentUser.id,
        date: new Date().toLocaleDateString()

    };


    // Add Booking

    bookings.push(booking);


    // Save Booking

    saveBookings();


    return true;

}



//  HANDLE BOOKING FORM


if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            // Check Login

            if (!currentUser) {

                bookingMessage.textContent =
                    "Please create an account before booking!";

                return;

            }


            // Get Form Values

            const name =studentName.value.trim();
            const email =studentEmail.value.trim().toLowerCase();
            const courseId =selectedCourse.value;
            const address =billingAddress.value.trim();
            const phone =mobileNumber.value.trim();


            // Validate Course

            if (!courseId) {

                bookingMessage.textContent =
                    "Please select a course!";

                return;

            }


            // Create Booking

            const success = createBooking(name,email,courseId,address,phone);


            if (!success) {

                bookingMessage.textContent =
                    "Unable to complete booking. Please check the selected course.";

                return;

            }


            // Success Message

            bookingMessage.textContent =
                "Your booking was successful!";


            // Reset Form

            bookingForm.reset();


            // Display Updated Bookings

            displayBookings();

        }
    );

}



//  DISPLAY USER BOOKINGS


function displayBookings() {

    if (!bookingsContainer) {

        return;

    }


    bookingsContainer.innerHTML = "";


    // Check Login

    if (!currentUser) {

        bookingsContainer.textContent =
            "Please login to view your bookings.";

        return;

    }


    // Filter Current User Bookings

    const userBookings =bookings.filter(function (booking) {

            return booking.userId === currentUser.id;

        });


    // Check Bookings

    if (userBookings.length === 0) {

        bookingsContainer.innerHTML =
            '<p class="empty-message">No bookings available.</p>';

        return;

    }


    // Display Bookings

    userBookings.forEach(function (booking) {

        const card =document.createElement("div");
        card.classList.add("booking-card");
        const title =document.createElement("h3");

        title.textContent =booking.course ;


        const name =document.createElement("p");
        name.textContent ="Name: " + booking.name;


        const email =document.createElement("p");
        email.textContent ="Email: " + booking.email;


        const date =document.createElement("p");
        date.textContent ="Date: " + booking.date;


        const address =document.createElement("p");
        address.textContent ="Address: " +booking.address ;


        const phone =document.createElement("p");
        phone.textContent = "Phone: " +booking.phone ;


        card.append(title,name,email,date,address,phone);


        bookingsContainer.appendChild(card);

    });

}



//  CREATE CHAT MESSAGE


function createMessage(messageText) {

    if (!currentUser) {

        return false;

    }


    const message = {

        id: Date.now(),
        userId: currentUser.id,
        studentName: currentUser.name,
        text: messageText,
        sender: "student",
        date: new Date().toLocaleString()

    };


    messages.push(message);


    saveMessages();


    return true;

}



//  HANDLE CHAT FORM


if (chatForm) {

    chatForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            // Check Login

            if (!currentUser) {

                chatMessageStatus.textContent =
                    "Please login before sending a message!";

                return;

            }


            // Get Message

            const messageText =chatMessage.value.trim();


            if (!messageText) {

                chatMessageStatus.textContent =
                    "Please write a message!";

                return;

            }


            // Create Message

            const success =createMessage(messageText);


            if (success) {

                chatMessageStatus.textContent =
                    "Message saved successfully!";

                chatForm.reset();

                displayMessages();

            }

        }
    );

}



//  DISPLAY CHAT MESSAGES


function displayMessages() {

    if (!messagesContainer) {

        return;

    }


    messagesContainer.innerHTML = "";


    // Check Login

    if (!currentUser) {

        messagesContainer.innerHTML =
            '<p class="empty-chat">Please login to view messages.</p>';

        return;

    }


    // Filter User Messages

    const userMessages =
        messages.filter(function (message) {

            return message.userId === currentUser.id;

        });


    // Check Messages

    if (userMessages.length === 0) {

        messagesContainer.innerHTML =
            '<p class="empty-chat">No messages yet.</p>';

        return;

    }


    // Display Messages

    userMessages.forEach(function (message) {

        const card =document.createElement("div");
        card.classList.add("chat-message");


        const sender =document.createElement("strong");
        sender.textContent =message.studentName;


        const content =document.createElement("p");
        content.textContent =message.text;


        const date =document.createElement("small");
        date.textContent =message.date;


        card.append(sender,content,date);


        messagesContainer.appendChild(card);

    });

}



// LOAD ALL DATA WHEN PAGE STARTS



// Load Courses

loadCourses();


// Load Bookings

loadBookings();


// Load Users

loadUsers();


// Load Messages

loadMessages();


// Load Teachers

loadTeachers();


// Restore Logged-in User

loadCurrentUser();

// Update Login / Logout Button

updateAuthButton();



//  DISPLAY DATA



// Display Courses

displayCourses();


// Populate Booking Dropdown

populateBookingCourseDropdown();


// Display Bookings

displayBookings();


// Display Messages

displayMessages();


//  CONSOLE INFORMATION


console.log("Courses:", courses);

console.log("Bookings:", bookings);

console.log("Users:", users);

console.log("Teachers:", teachers);

console.log("Messages:", messages);

console.log("Current User:", currentUser);

console.log("Westcoast Education App Loaded Successfully!");
