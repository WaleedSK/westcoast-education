


//  Select HTML Elements



// Courses

const courseForm =document.querySelector("#courseForm");

const courseTitle =document.querySelector("#courseTitle");

const courseNumber =document.querySelector("#courseNumber");

const courseDescription =document.querySelector("#courseDescription");

const courseDuration = document.querySelector("#courseDuration");

const courseCost =document.querySelector("#courseCost");

const courseSchedule =document.querySelector("#courseSchedule");

const learningMethod =document.querySelector("#learningMethod");

const courseMessage =document.querySelector("#courseMessage");

const adminCoursesContainer =document.querySelector("#adminCoursesContainer");


// Students

const studentsContainer =document.querySelector("#studentsContainer");

const searchStudent =document.querySelector("#searchStudent");

const studentMessage =document.querySelector("#studentMessage");

const totalStudents =document.querySelector("#totalStudents");

const totalBookings =document.querySelector("#totalBookings");


// Edit Student

const editStudentSection =document.querySelector("#editStudentSection");

const editStudentForm =document.querySelector("#editStudentForm");

const editStudentId =document.querySelector("#editStudentId");

const editStudentName =document.querySelector("#editStudentName");

const editStudentEmail =document.querySelector("#editStudentEmail");

const editMessage =document.querySelector("#editMessage");

const cancelEdit =document.querySelector("#cancelEdit");


// Teachers

const teacherForm =document.querySelector("#teacherForm");

const teacherName =document.querySelector("#teacherName");

const teacherEmail =document.querySelector("#teacherEmail");

const teacherPhone =document.querySelector("#teacherPhone");

const teacherSpecialization =document.querySelector("#teacherSpecialization");

const teacherExperience =document.querySelector("#teacherExperience");

const teacherMessage =document.querySelector("#teacherMessage");

const teachersContainer = document.querySelector("#teachersContainer");


// Teacher Course Assignment

const assignmentForm =document.querySelector("#assignmentForm");

const selectTeacher =document.querySelector("#selectTeacher");

const selectCourse =document.querySelector("#selectCourse");

const assignmentMessage =document.querySelector("#assignmentMessage");

const assignmentsContainer =document.querySelector("#assignmentsContainer");



// Load Data from localStorage



// Load Data 

function loadData(key) {

    try {

        const savedData = localStorage.getItem(key);

        return savedData ? JSON.parse(savedData) : [];

    } catch (error) {

        console.error("Error loading " + key, error);

        return [];

    }

}


// Load Students

let students = loadData("westcoastUsers");


// Load Bookings

let bookings = loadData("westcoastBookings");


// Load Courses

let courses = loadData("westcoastCourses");


// Load Teachers

let teachers = loadData("westcoastTeachers");


// Check Arrays

if (!Array.isArray(students)) students = [];

if (!Array.isArray(bookings)) bookings = [];

if (!Array.isArray(courses)) courses = [];

if (!Array.isArray(teachers)) teachers = [];



//  Save Data



// Save Students

function saveStudents() {

    localStorage.setItem(
        "westcoastUsers",
        JSON.stringify(students)
    );

}


// Save Bookings

function saveBookings() {

    localStorage.setItem(
        "westcoastBookings",
        JSON.stringify(bookings)
    );

}


// Save Teachers

function saveTeachers() {

    localStorage.setItem(
        "westcoastTeachers",
        JSON.stringify(teachers)
    );

}


// Save Courses

function saveCourses() {

    localStorage.setItem(
        "westcoastCourses",
        JSON.stringify(courses)
    );

}


// Update Dashboard Statistics


function updateStatistics() {

    if (totalStudents) {

        totalStudents.textContent = students.length;

    }

    if (totalBookings) {

        totalBookings.textContent = bookings.length;

    }

}



//  Get Student Bookings


function getStudentBookings(student) {

    return bookings.filter(function (booking) {

        if (!booking.email || !student.email) {

            return false;

        }

        return (
            booking.email.toLowerCase() === student.email.toLowerCase()
        );

    });

}



// Display Students


function displayStudents(studentList = students) {

    studentsContainer.innerHTML = "";


    // Check Students

    if (studentList.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 5;

        cell.textContent = "No students found.";

        row.appendChild(cell);

        studentsContainer.appendChild(row);

        return;

    }


    // Loop Through Students

    studentList.forEach(function (student) {

        const row = document.createElement("tr");


        // Student Name

        const nameCell = document.createElement("td");

        nameCell.textContent = student.name || student.fullName ;


        // Student Email

        const emailCell = document.createElement("td");

        emailCell.textContent =student.email ;


        // Mobile Number

        const mobileCell = document.createElement("td");

        mobileCell.textContent =student.mobileNumber ||student.phone;
            


        // Billing Address

        const addressCell = document.createElement("td");

        addressCell.textContent =student.billingAddress ||student.address
            


        // Actions

        const actionCell = document.createElement("td");


        // Edit Button

        const editButton = document.createElement("button");

        editButton.type = "button";

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function () {

            openEditStudent(student.id);

        });


        // Delete Button

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            deleteStudent(student.id);

        });


        actionCell.appendChild(editButton);

        actionCell.appendChild(deleteButton);


        // Add Cells

        row.appendChild(nameCell);

        row.appendChild(emailCell);

        row.appendChild(mobileCell);

        row.appendChild(addressCell);

        row.appendChild(actionCell);


        studentsContainer.appendChild(row);

    });

}



// Search Students

searchStudent.addEventListener("input", function () {

    const searchValue =searchStudent.value.toLowerCase().trim();


    const filteredStudents = students.filter(
        function (student) {

            const name =(student.name || student.fullName).toLowerCase();

            const email =student.email.toLowerCase();


            return (
                name.includes(searchValue) ||
                email.includes(searchValue)
            );

        }
    );


    displayStudents(filteredStudents);

});



//  Open Edit Student Form


function openEditStudent(studentId) {

    const student = students.find(function (item) {

        return String(item.id) === String(studentId);

    });


    if (!student) {

        studentMessage.textContent =
            "Student not found.";

        return;

    }


    // Fill Form

    editStudentId.value = student.id;

    editStudentName.value = student.name || student.fullName ;

    editStudentEmail.value =student.email ;


    editMessage.textContent = "";


    // Show Form

    editStudentSection.hidden = false;


    editStudentSection.scrollIntoView({

        behavior: "smooth"

    });

}



//  Update Student


editStudentForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get Values

    const studentId = editStudentId.value;

    const newName =editStudentName.value.trim();

    const newEmail =editStudentEmail.value.trim().toLowerCase();


    // Validate

    if (!newName || !newEmail) {

        editMessage.textContent =
            "Please complete all fields.";

        return;

    }


    // Check Duplicate Email

    const emailExists = students.some(function (student) {

        return (
            student.email &&
            student.email.toLowerCase() === newEmail &&
            String(student.id) !== String(studentId)
        );

    });


    if (emailExists) {

        editMessage.textContent =
            "This email is already registered.";

        return;

    }


    // Find Student

    const student = students.find(function (item) {

        return String(item.id) === String(studentId);

    });


    if (!student) {

        editMessage.textContent =
            "Student not found.";

        return;

    }


    const oldEmail = student.email;


    // Update Student

    student.name = newName;

    student.email = newEmail;


    // Update Related Bookings

    bookings.forEach(function (booking) {

        if (
            booking.email &&
            oldEmail &&
            booking.email.toLowerCase() ===
            oldEmail.toLowerCase()
        ) {

            booking.name = newName;

            booking.email = newEmail;

        }

    });


    // Save Changes

    saveStudents();

    saveBookings();


    // Update Page

    displayStudents(students);

    updateStatistics();


    // Close Form

    editStudentSection.hidden = true;

    editStudentForm.reset();


    studentMessage.textContent =
        "Student updated successfully!";

});



//  Cancel Edit


cancelEdit.addEventListener("click", function () {

    editStudentSection.hidden = true;

    editStudentForm.reset();

    editMessage.textContent = "";

});


//  Delete Student


function deleteStudent(studentId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );


    if (!confirmDelete) {

        return;

    }


    // Remove Student

    students = students.filter(function (student) {

        return String(student.id) !== String(studentId);

    });


    // Save Students

    saveStudents();


    // Update Page

    displayStudents(students);

    updateStatistics();


    // Close Edit Form

    editStudentSection.hidden = true;


    studentMessage.textContent =
        "Student deleted successfully!";

}



// Display Courses


function displayCourses() {

    adminCoursesContainer.innerHTML = "";


    if (courses.length === 0) {

        adminCoursesContainer.textContent =
            "No courses available.";

        return;

    }


    courses.forEach(function (course) {

        const card = document.createElement("div");
        card.classList.add("course-card");


        // Course Title

        const title = document.createElement("h3");
        title.textContent =course.title || course.name ;


        // Course Number

        const number = document.createElement("p");
        number.textContent ="Course Number: " +(course.number || course.courseNumber );


        // Description

        const description = document.createElement("p");
        description.textContent =course.description ;


        // Duration

        const duration = document.createElement("p");
        duration.textContent ="Duration: " + course.duration ;


        // Cost

        const cost = document.createElement("p");
        cost.textContent = "Cost: " + course.cost ;


        // Schedule

        const schedule = document.createElement("p");
        schedule.textContent = "Schedule: " + course.schedule;


        // Learning Method

        const method = document.createElement("p");
        method.textContent = "Learning Method: " +course.learningMethod ;


        // Delete Button

        const deleteButton =document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete Course";

        deleteButton.addEventListener("click", function () {

            deleteCourse(course.id);

        });


        card.appendChild(title);

        card.appendChild(number);

        card.appendChild(description);

        card.appendChild(duration);

        card.appendChild(cost);

        card.appendChild(schedule);

        card.appendChild(method);

        card.appendChild(deleteButton);


        adminCoursesContainer.appendChild(card);

    });

}



//  Add New Course


courseForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get Values

    const title = courseTitle.value.trim();
    const number = courseNumber.value.trim();
    const description =courseDescription.value.trim();
    const duration = courseDuration.value.trim();
    const cost = Number(courseCost.value);
    const schedule = courseSchedule.value.trim();
    const method = learningMethod.value;


    // Validate

    if (
        !title ||
        !number ||
        !description ||
        !duration ||
        courseCost.value === "" ||
        !schedule ||
        !method ||
        cost < 0
    ) {

        courseMessage.textContent =
            "Please complete all course fields.";

        return;

    }


    // Check Duplicate Course Number

    const courseExists = courses.some(function (course) {

        return (
            String(course.number || course.courseNumber)
            .toLowerCase() === number.toLowerCase()
        );

    });


    if (courseExists) {

        courseMessage.textContent =
            "This course number already exists.";

        return;

    }


    // Create Course

    const newCourse = {

        id: Date.now(),
        title: title,
        number: number,
        description: description,
        duration: duration,
        cost: cost,
        schedule: schedule,
        learningMethod: method,
        teacherId: null

    };


    // Add Course

    courses.push(newCourse);


    // Save

    saveCourses();


    // Update Page

    displayCourses();

    populateCourseDropdown();

    displayAssignments();


    // Reset Form

    courseForm.reset();


    courseMessage.textContent =
        "Course added successfully!";

});



//  Delete Course


function deleteCourse(courseId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this course?"
    );


    if (!confirmDelete) {

        return;

    }


    courses = courses.filter(function (course) {

        return String(course.id) !== String(courseId);

    });


    saveCourses();


    displayCourses();

    populateCourseDropdown();

    displayAssignments();


    courseMessage.textContent =
        "Course deleted successfully!";

}



//  Display Teachers


function displayTeachers() {

    teachersContainer.innerHTML = "";


    if (teachers.length === 0) {

        teachersContainer.textContent =
            "No teachers registered yet.";

        return;

    }


    teachers.forEach(function (teacher) {

        const teacherCard =document.createElement("div");
        teacherCard.classList.add("teacher-card");


        // Teacher Name

        const name = document.createElement("h3");
        name.textContent = teacher.name ;


        // Email

        const email = document.createElement("p");
        email.textContent ="Email: " + teacher.email ;


        // Phone

        const phone = document.createElement("p");
        phone.textContent ="Phone: " + teacher.phone ;


        // Specialization

        const specialization =document.createElement("p");
        specialization.textContent = "Specialization: " +teacher.specialization ;


        // Experience

        const experience = document.createElement("p");
        experience.textContent = "Experience: " + teacher.experience  + " years";


        // Delete Button

        const deleteButton =document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete Teacher";

        deleteButton.addEventListener("click", function () {

            deleteTeacher(teacher.id);

        });


        // Add Elements

        teacherCard.appendChild(name);

        teacherCard.appendChild(email);

        teacherCard.appendChild(phone);

        teacherCard.appendChild(specialization);

        teacherCard.appendChild(experience);

        teacherCard.appendChild(deleteButton);


        teachersContainer.appendChild(teacherCard);

    });

}



//  Add New Teacher


teacherForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get Values

    const name = teacherName.value.trim();
    const email =teacherEmail.value.trim().toLowerCase();
    const phone = teacherPhone.value.trim();
    const specialization =teacherSpecialization.value.trim();
    const experience =Number(teacherExperience.value);


    // Validate

    if (
        !name ||
        !email ||
        !phone ||
        !specialization ||
        teacherExperience.value.trim() === "" ||
        experience < 0
    ) {

        teacherMessage.textContent =
            "Please complete all fields correctly.";

        return;

    }


    // Check Duplicate Email

    const emailExists = teachers.some(function (teacher) {

        return (
            teacher.email &&
            teacher.email.toLowerCase() === email
        );

    });


    if (emailExists) {

        teacherMessage.textContent =
            "This teacher email is already registered.";

        return;

    }


    // Create Teacher

    const newTeacher = {

        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        specialization: specialization,
        experience: experience

    };


    // Add Teacher

    teachers.push(newTeacher);


    // Save

    saveTeachers();


    // Update Page

    displayTeachers();

    populateTeacherDropdown();


    // Reset Form

    teacherForm.reset();


    teacherMessage.textContent =
        "Teacher added successfully!";

});



//  Delete Teacher


function deleteTeacher(teacherId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this teacher?"
    );


    if (!confirmDelete) {

        return;

    }


    // Remove Teacher

    teachers = teachers.filter(function (teacher) {

        return String(teacher.id) !== String(teacherId);

    });


    // Remove Teacher Assignment from Courses

    courses.forEach(function (course) {

        if (String(course.teacherId) === String(teacherId)) {

            course.teacherId = null;

        }

    });


    // Save

    saveTeachers();

    saveCourses();


    // Update Page

    displayTeachers();

    populateTeacherDropdown();

    displayAssignments();


    teacherMessage.textContent =
        "Teacher deleted successfully!";

}



//  Populate Teacher Dropdown


function populateTeacherDropdown() {

    selectTeacher.innerHTML = "";


    const defaultOption =document.createElement("option");

    defaultOption.value = "";

    defaultOption.textContent = "Select a teacher";

    selectTeacher.appendChild(defaultOption);


    teachers.forEach(function (teacher) {

        const option =document.createElement("option");

        option.value = teacher.id;

        option.textContent = teacher.name;

        selectTeacher.appendChild(option);

    });

}



//  Populate Course Dropdown


function populateCourseDropdown() {

    selectCourse.innerHTML = "";


    const defaultOption =document.createElement("option");

    defaultOption.value = "";

    defaultOption.textContent = "Select a course";

    selectCourse.appendChild(defaultOption);


    courses.forEach(function (course) {

        const option =document.createElement("option");

        option.value = course.id;

        option.textContent =
            (course.title || course.name ) +
            " (" +
            (course.number || course.courseNumber ) +
            ")";

        selectCourse.appendChild(option);

    });

}



//  Assign Teacher to Course


assignmentForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get Selected Values

    const teacherId = selectTeacher.value;

    const courseId = selectCourse.value;


    // Validate

    if (!teacherId || !courseId) {

        assignmentMessage.textContent =
            "Please select a teacher and a course.";

        return;

    }


    // Find Teacher

    const teacher = teachers.find(function (item) {

        return String(item.id) === String(teacherId);

    });


    // Find Course

    const course = courses.find(function (item) {

        return String(item.id) === String(courseId);

    });


    if (!teacher || !course) {

        assignmentMessage.textContent =
            "Teacher or course not found.";

        return;

    }


  


    // Assign Teacher

    course.teacherId = teacher.id;


    // Save

    saveCourses();


    // Update Page

    displayAssignments();


    // Reset Form

    assignmentForm.reset();


    assignmentMessage.textContent =
        teacher.name + " assigned to " +
        (course.title || course.name) +
        " successfully!";

});



// Display Teacher Assignments


function displayAssignments() {

    assignmentsContainer.innerHTML = "";


    if (courses.length === 0) {

        assignmentsContainer.textContent =
            "No courses available.";

        return;

    }


    courses.forEach(function (course) {

        // Find Teacher

        const teacher = teachers.find(function (item) {

            return String(item.id) === String(course.teacherId);

        });


        // Create Card

        const assignmentCard =document.createElement("div");
        assignmentCard.classList.add("teacher-card");


        // Course Title

        const title = document.createElement("h3");
        title.textContent =course.title || course.name ;


        // Course Number

        const number = document.createElement("p");
        number.textContent = "Course Number: " + (course.number || course.courseNumber );


        // Teacher Name

        const teacherElement = document.createElement("p");

        teacherElement.textContent = teacher
            ? "Teacher: " + teacher.name
            : "Teacher: Not assigned";


        // Add Elements

        assignmentCard.appendChild(title);

        assignmentCard.appendChild(number);

        assignmentCard.appendChild(teacherElement);


        assignmentsContainer.appendChild(assignmentCard);

    });

}



//  Display Data on Page Load



// Display Students

displayStudents(students);


// Display Teachers

displayTeachers();


// Display Courses

displayCourses();


// Populate Teacher Dropdown

populateTeacherDropdown();


// Populate Course Dropdown

populateCourseDropdown();


// Display Assignments

displayAssignments();


// Update Statistics

updateStatistics();
