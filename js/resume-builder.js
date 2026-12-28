document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("rbResumeForm");
    if (!form) {
        return;
    }

    // Get all input fields

    const fields = {
        name: document.getElementById("rbNameInput"),
        role: document.getElementById("rbRoleInput"),
        email: document.getElementById("rbEmailInput"),
        phone: document.getElementById("rbPhoneInput"),
        location: document.getElementById("rbLocationInput"),
        profile: document.getElementById("rbProfileInput"),
        education: document.getElementById("rbEducationInput"),
        skills: document.getElementById("rbSkillsInput"),
        experience: document.getElementById("rbExperienceInput"),
        projects: document.getElementById("rbProjectsInput"),
        cert: document.getElementById("rbCertInput"),
        languages: document.getElementById("rbLanguagesInput"),
        references: document.getElementById("rbReferencesInput")
    };

    // Prevent default form submission

    form.addEventListener("submit", function(event) {
        event.preventDefault();
    });

    // Display text in the resume

    function putText(id, value) {
        document.getElementById(id).textContent = value.trim();
    }

    // Display technical skills

    function showSkills() {
        const list = document.getElementById("rbSkillsPreview");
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
        const area = document.getElementById("rbProjectsPreview");
        area.innerHTML = "";

        const projects = fields.projects.value.split(/\n\s*\n/);

        projects.forEach(function(project) {
            if (project.trim() !== "") {
                const block = document.createElement("div");
                block.className = "rb-project";

                const paragraph = document.createElement("p");
                paragraph.textContent = project.trim();

                block.appendChild(paragraph);
                area.appendChild(block);
            }
        });
    }

    // Update the resume

    function updateResume() {
        putText("rbNamePreview", fields.name.value);
        putText("rbRolePreview", fields.role.value);
        putText("rbEducationPreview", fields.education.value);
        putText("rbProfilePreview", fields.profile.value);
        putText("rbExperiencePreview", fields.experience.value);
        putText("rbCertPreview", fields.cert.value);
        putText("rbLanguagesPreview", fields.languages.value);
        putText("rbReferencesPreview", fields.references.value);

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

        putText("rbContactPreview", contact.join("\n"));

        showSkills();
        showProjects();

        // Hide references when empty

        document.getElementById("rbReferencesSection").style.display =
            fields.references.value.trim() ? "block" : "none";
    }

    // Update button

    document.getElementById("rbUpdateButton")
        .addEventListener("click", updateResume);

    // Clear all button

    document.getElementById("rbClearButton")
        .addEventListener("click", function() {
            form.reset();
            document.getElementById("rbPhotoPreview").textContent = "Your Photo";
            updateResume();
        });

    // Upload profile photo

    document.getElementById("rbPhotoInput")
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

                const preview = document.getElementById("rbPhotoPreview");
                preview.innerHTML = "";
                preview.appendChild(image);
            };

            reader.readAsDataURL(file);
        });

    // Print or save as PDF

    document.getElementById("rbPrintButton")
        .addEventListener("click", function() {
            updateResume();
            window.print();
        });

    // Start with a blank resume

    form.reset();
    document.getElementById("rbPhotoPreview").textContent = "Your Photo";
    updateResume();
});
