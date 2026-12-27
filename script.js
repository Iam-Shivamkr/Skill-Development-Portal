// Get all input fields

const fields = {
    name: document.getElementById("nameInput"),
    role: document.getElementById("roleInput"),
    email: document.getElementById("emailInput"),
    phone: document.getElementById("phoneInput"),
    location: document.getElementById("locationInput"),
    profile: document.getElementById("profileInput"),
    education: document.getElementById("educationInput"),
    skills: document.getElementById("skillsInput"),
    experience: document.getElementById("experienceInput"),
    projects: document.getElementById("projectsInput"),
    cert: document.getElementById("certInput"),
    languages: document.getElementById("languagesInput"),
    references: document.getElementById("referencesInput")
};

// Prevent default form submission

document.getElementById("resumeForm")
.addEventListener("submit", function(event) {
    event.preventDefault();
});

// Display text in the resume

function putText(id, value) {

    document.getElementById(id).textContent = value.trim();

}

// Display technical skills

function showSkills() {

    const list = document.getElementById("skillsPreview");

    list.innerHTML = "";

    const skills = fields.skills.value.split("\n");

    skills.forEach(function(skill) {

        if (skill.trim() !== "") {

            const item = document.createElement("li");

            item.textContent = skill.trim();

            list.appendChild(item);

        }

    });

}

// Display projects

function showProjects() {

    const area = document.getElementById("projectsPreview");

    area.innerHTML = "";

    const projects = fields.projects.value.split(/\n\s*\n/);

    projects.forEach(function(project) {

        if (project.trim() !== "") {

            const block = document.createElement("div");

            block.className = "project";

            const paragraph = document.createElement("p");

            paragraph.textContent = project.trim();

            block.appendChild(paragraph);

            area.appendChild(block);

        }

    });

}

// Update the resume

function updateResume() {

    putText("namePreview", fields.name.value);

    putText("rolePreview", fields.role.value);

    putText("educationPreview", fields.education.value);

    putText("profilePreview", fields.profile.value);

    putText("experiencePreview", fields.experience.value);

    putText("certPreview", fields.cert.value);

    putText("languagesPreview", fields.languages.value);

    putText("referencesPreview", fields.references.value);

    // Contact information

    const contact = [];

    if (fields.email.value.trim()) {
        contact.push("Email: " + fields.email.value.trim());
    }

    if (fields.phone.value.trim()) {
        contact.push("Phone: " + fields.phone.value.trim());
    }

    if (fields.location.value.trim()) {
        contact.push("Location: " + fields.location.value.trim());
    }

    putText("contactPreview", contact.join("\n"));

    showSkills();

    showProjects();

    // Hide references when empty

    document.getElementById("referencesSection").style.display =
        fields.references.value.trim() ? "block" : "none";

}

// Update button

document.getElementById("updateButton")
.addEventListener("click", updateResume);

// Clear all button

document.getElementById("clearButton")
.addEventListener("click", function() {

    document.getElementById("resumeForm").reset();

    document.getElementById("photoPreview").textContent = "Your Photo";

    updateResume();

});

// Upload profile photo

document.getElementById("photoInput")
.addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {

        alert("Please select an image file.");

        event.target.value = "";

        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        const image = document.createElement("img");

        image.src = reader.result;

        image.alt = "Profile Photo";

        const preview = document.getElementById("photoPreview");

        preview.innerHTML = "";

        preview.appendChild(image);

    };

    reader.readAsDataURL(file);

});

// Print or save as PDF

document.getElementById("printButton")
.addEventListener("click", function() {

    updateResume();

    window.print();

});

// Start with a blank resume

window.addEventListener("load", function() {

    document.getElementById("resumeForm").reset();

    document.getElementById("photoPreview").textContent = "Your Photo";

    updateResume();

});

updateResume();
