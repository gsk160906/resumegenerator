// ---------------------------
// LIVE UPDATE BASIC DETAILS
// ---------------------------
function save(key, value) {
    localStorage.setItem(key, value);
}

document.getElementById("nameInput").addEventListener("input", function () {
    let value = this.value;
    
    // Remove all characters except alphabets and spaces
    value = value.replace(/[^A-Za-z ]/g, "");

    const maxLength = 50;
    if (value.length > maxLength) {
        value = value.slice(0, maxLength);
    }
    this.value = value;  // Put filtered value back

    document.getElementById("namePreview").textContent = value;
});

document.getElementById("locationInput").addEventListener("input",function(){
    let location = this.value;
    location = location.replace(/[^A-Za-z ]/g, "");
    this.value = location;
    document.getElementById("locationPreview").innerText = locationInput.value;
});

document.getElementById("phoneInput").addEventListener("input", function () {
    let value = this.value;

    // Remove all NON-digit characters
    value = value.replace(/\D/g, "");

    if (value.length > 10) {
        value = value.slice(0, 10);
    }

    this.value = value;  // Put cleaned value back

    document.getElementById("phonePreview").innerText = value;
});

document.getElementById("emailInput").addEventListener("input", function () {
    const email = this.value;
    const preview = document.getElementById("emailPreview");

    // Regular Expression to allow only Gmail addresses
    const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (gmailPattern.test(email)) {
        // Valid Gmail
        preview.innerText = email;
        preview.style.color = "green"; // optional visual feedback
    } else {
        // Invalid Gmail
        preview.innerText = "Invalid Gmail!";
        preview.style.color = "red"; // optional visual feedback
    }
});


document.getElementById("githubInput").addEventListener("input", function () {
    const value = this.value;
    const preview = document.getElementById("githubPreview");

    const githubPattern = /^https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_-]+\/?$/;

    if (githubPattern.test(value)) {
        preview.innerText = value;
        preview.href = value;
        preview.style.color = "blue";
    } else {
        preview.innerText = "Invalid GitHub URL";
        preview.href = "#";
        preview.style.color = "red";
    }
});

document.getElementById("linkedinInput").addEventListener("input", function () {
    const value = this.value;
    const preview = document.getElementById("linkedinPreview");

    const linkedinPattern = /^https?:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/;

    if (linkedinPattern.test(value)) {
        preview.innerText = value;
        preview.href = value;
        preview.style.color = "blue";
    } else {
        preview.innerText = "Invalid LinkedIn URL";
        preview.href = "#";
        preview.style.color = "red";
    }
});

// ---------------------------
// ABOUT
// ---------------------------

document.getElementById("aboutInput").addEventListener("input", function () {
    const maxLength = 300; // maximum characters
    let value = this.value;

    if (value.length > maxLength) {
        value = value.slice(0, maxLength);
        this.value = value; // trim extra characters
    }

    document.getElementById("aboutPreview").innerText = value;
});

// ---------------------------
// EDUCATION
// ---------------------------

document.getElementById("collegeNameInput").addEventListener("input", function () {
    let value = this.value;

    // Limit to 100 characters
    if (value.length > 100) {
        value = value.slice(0, 100);
    }

    this.value = value;
    document.getElementById("collegeNamePreview").innerText = value;
});

document.getElementById("courseInput").addEventListener("input", function () {
    let value = this.value;

    // Limit to 50 characters
    if (value.length > 50) {
        value = value.slice(0, 50);
    }

    this.value = value;
    document.getElementById("coursePreview").innerText = value;
});

document.getElementById("cgpaInput").addEventListener("input", () => {
    cgpaPreview.innerText = cgpaInput.value;
});

function updateStudyPeriod() {
    const startYear = parseInt(document.getElementById("startYearInput").value);
    const endYear = parseInt(document.getElementById("endYearInput").value);
    const preview = document.getElementById("studyPeriodPreview");

    // Validate years
    if (isNaN(startYear) || isNaN(endYear)) {
        preview.innerText = "Invalid years";
        preview.style.color = "red";
        return;
    }

    if (startYear > endYear) {
        preview.innerText = "Start year cannot be after end year";
        preview.style.color = "red";
        return;
    }

    if (startYear < 1900 || endYear > 2100) {
        preview.innerText = "Year out of range (1900-2100)";
        preview.style.color = "red";
        return;
    }

    // Valid study period
    preview.innerText = `${startYear} - ${endYear}`;
    preview.style.color = "black";
}

startYearInput.addEventListener("input", updateStudyPeriod);
endYearInput.addEventListener("input", updateStudyPeriod);

document.getElementById("schoolNameInput").addEventListener("input", function () {
    let value = this.value;

    // Limit to 100 characters
    if (value.length > 100) {
        value = value.slice(0, 100);
    }

    this.value = value;
    document.getElementById("schoolNamePreview").innerText = value;
});

const hscInput = document.getElementById("hscInput");
const hscPreview = document.getElementById("hscPreview");

hscInput.addEventListener("input", function () {
    let value = this.value;

    // Remove everything except digits and dot
    value = value.replace(/[^0-9.]/g, "");

    // Allow only the first dot
    const dotIndex = value.indexOf(".");
    if (dotIndex !== -1) {
        value = value.substring(0, dotIndex + 1) + value.substring(dotIndex + 1).replace(/\./g, "");
    }

    // Parse float to clamp if > 100
    const num = parseFloat(value);
    if (!isNaN(num)) {
        if (num > 100) {
            value = "100"; // prevent typing beyond 100
        }
        if (num < 0) {
            value = "0";
        }
    }

    this.value = value;
    hscPreview.innerText = value ? value + "%" : "";
});



// ---------------------------
// SKILLS (AUTO LISTING)
// ---------------------------

function updateSkills() {
    const lang = languagesInput.value.split(",");
    const web = webdevInput.value.split(",");
    const frame = frameworksInput.value.split(",");
    const db = databasesInput.value.split(",");
    const tools = toolsInput.value.split(",");

    skillsPreview.innerHTML = `
        <li><strong>Languages:</strong> ${lang.join(", ")}</li>
        <li><strong>Web Development:</strong> ${web.join(", ")}</li>
        <li><strong>Frameworks:</strong> ${frame.join(", ")}</li>
        <li><strong>Databases:</strong> ${db.join(", ")}</li>
        <li><strong>Tools:</strong> ${tools.join(", ")}</li>
    `;
}

languagesInput.addEventListener("input", updateSkills);
webdevInput.addEventListener("input", updateSkills);
frameworksInput.addEventListener("input", updateSkills);
databasesInput.addEventListener("input", updateSkills);
toolsInput.addEventListener("input", updateSkills);

// ---------------------------
// PROJECTS (Dynamic)
// ---------------------------

let projectCount = 0;

function addProject() {
    projectCount++;

    let div = document.createElement("div");
    div.className = "mb-3";
    div.innerHTML = `
        <input id="projTitle${projectCount}" class="form-control mb-1" placeholder="Project Title">

        <textarea id="projDesc${projectCount}" class="form-control" 
            placeholder="Project Description (Explain briefly)">
        </textarea>
    `;

    document.getElementById("projectContainer").appendChild(div);

    // Live update listeners
    div.querySelector(`#projTitle${projectCount}`).addEventListener("input", updateProjects);
    div.querySelector(`#projDesc${projectCount}`).addEventListener("input", updateProjects);
}

function updateProjects() {
  const projectPreview = document.getElementById("projectsPreview");
  projectPreview.innerHTML = ""; // clear old preview

  for (let i = 1; i <= projectCount; i++) {
    const titleEl = document.getElementById(`projTitle${i}`);
    const descEl  = document.getElementById(`projDesc${i}`);

    const title = titleEl ? titleEl.value.trim() : "";
    const desc  = descEl  ? descEl.value.trim()  : "";

    if (!title) continue;

    // Title element
    const pTitle = document.createElement("p");
    pTitle.className = "mb-1";
    pTitle.style.fontWeight = "700";
    pTitle.textContent = title;
    projectPreview.appendChild(pTitle);

    // Description element (textContent avoids unwanted leading spaces/newlines)
    const pDesc = document.createElement("p");
    pDesc.className = "project-desc-first-line";
    pDesc.textContent = desc; // keep user line breaks (pre-wrap handles it)
    projectPreview.appendChild(pDesc);
  }
  localStorage.setItem("projects", JSON.stringify(getProjectsData()));
}

function getProjectsData() {
  let arr = [];

  for (let i = 1; i <= projectCount; i++) {
    arr.push({
      title: document.getElementById(`projTitle${i}`)?.value || "",
      desc:  document.getElementById(`projDesc${i}`)?.value || ""
    });
  }
  return arr;
}


// ---------------------------
// ACHIEVEMENTS
// ---------------------------

let achieveCount = 0;

function addAchievementItem() {
    achieveCount++;

    let input = document.createElement("input");
    input.className = "form-control mb-2";
    input.placeholder = "Like won Smart India Hackathon";
    input.id = `achievement${achieveCount}`;

    document.getElementById("achievementsContainer").appendChild(input);

    input.addEventListener("input", updateAchievements);
}

function updateAchievements() {
    achievementsPreview.innerHTML = "";

    for (let i = 1; i <= achieveCount; i++) {
        let val = document.getElementById(`achievement${i}`).value;
        if (val) {
            achievementsPreview.innerHTML += `<li>${val}</li>`;
        }
    }
    localStorage.setItem("achievementsData", JSON.stringify(getAchievements()));
}


function getAchievements() {
    let arr = [];
    for (let i = 1; i <= achieveCount; i++) {
        let value = document.getElementById(`achievement${i}`)?.value || "";
        arr.push(value);
    }
    return arr;
}

// ---------------------------
// CERTIFICATIONS
// ---------------------------

let certCount = 0;

function addCertificationItem() {
    certCount++;

    let div = document.createElement("div");
    div.className = "mb-2";
    div.innerHTML = `
        <input id="certTitle${certCount}" class="form-control mb-1" placeholder="Certificate Title">
        <input id="certLink${certCount}" class="form-control" placeholder="Certificate Link">
    `;

    document.getElementById("certificationsContainer").appendChild(div);

    div.querySelector(`#certTitle${certCount}`).addEventListener("input", updateCerts);
    div.querySelector(`#certLink${certCount}`).addEventListener("input", updateCerts);
}

function updateCerts() {
    certificationsPreview.innerHTML = "";

    for (let i = 1; i <= certCount; i++) {
        let t = document.getElementById(`certTitle${i}`).value;
        let l = document.getElementById(`certLink${i}`).value;

        if (t) {
            certificationsPreview.innerHTML += `
                <li>${t} – <a href="${l}" target="_blank">View Certificate</a></li>
            `;
        }
    }
    localStorage.setItem("certifications", JSON.stringify(getCertifications()));
}

function getCertifications(){
    let c = [];
    for (let i = 1; i <= certCount; i++) {
    c.push({
        title: document.getElementById(`certTitle${i}`)?.value || "",
        link: document.getElementById(`certLink${i}`)?.value || ""
    });
}
    return c;
}

// ---------------------------
// COURSEWORK
// ---------------------------

document.getElementById("courseworkInput").addEventListener("input", () => {
    courseworkPreview.innerText = courseworkInput.value;
});



// ---------------------------
// AUTO SAVE: BASIC INPUTS
// ---------------------------

const autoSaveFields = [
    "nameInput", "locationInput", "phoneInput", "emailInput",
    "githubInput", "linkedinInput", "aboutInput",
    "collegeNameInput", "courseInput", "cgpaInput",
    "startYearInput", "endYearInput",
    "schoolNameInput", "hscInput",
    "languagesInput", "webdevInput", "frameworksInput",
    "databasesInput", "toolsInput",
    "courseworkInput"
];

autoSaveFields.forEach(id => {
    if (document.getElementById(id)) {
        document.getElementById(id).addEventListener("input", function () {
            save(id, this.value);
        });
    }
});

window.onload = function () {
    loadAllData();
};

function loadAllData() {

    // Load simple fields
    autoSaveFields.forEach(id => {
        let saved = localStorage.getItem(id);
        if (saved !== null) {
            document.getElementById(id).value = saved;
            document.getElementById(id).dispatchEvent(new Event("input"));
        }
    });

    // Load projects
    let p = JSON.parse(localStorage.getItem("projects") || "[]");
    p.forEach(proj => {
        addProject();
        document.getElementById(`projTitle${projectCount}`).value = proj.title;
        document.getElementById(`projDesc${projectCount}`).value = proj.desc;
    });
    updateProjects();

    // Load achievements
    let a = JSON.parse(localStorage.getItem("achievementsData") || "[]");
    a.forEach(val => {
        addAchievementItem();
        document.getElementById(`achievement${achieveCount}`).value = val;
    });
    updateAchievements();

    // Load certifications
    let c = JSON.parse(localStorage.getItem("certifications") || "[]");
    c.forEach(cert => {
        addCertificationItem();
        document.getElementById(`certTitle${certCount}`).value = cert.title;
        document.getElementById(`certLink${certCount}`).value = cert.link;
    });
    updateCerts();
}



function downloadPDF() {
    const resume = document.getElementById("resumePreview");

    // Dynamic filename from namePreview
    let username = document.getElementById("namePreview").innerText.trim();
    if (!username) username = "My_Resume";

    // Create wrapper (isolated rendering)
    const wrapper = document.createElement("div");
    wrapper.style.position = "fixed";
    wrapper.style.top = "0";
    wrapper.style.left = "0";
    wrapper.style.width = "800px";
    wrapper.style.padding = "40px";
    wrapper.style.background = "white";
    wrapper.style.zIndex = "-1";

    // Clone resume
    const clone = resume.cloneNode(true);
    clone.classList.add("pdf-scale");
    clone.classList.add("pdf-padding");

    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    const opt = {
        margin: 0,
        filename: username + ".pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 2, scrollX: 0, scrollY: 0 },
        jsPDF: { unit: "pt", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(clone).save().then(() => {
        wrapper.remove();   // Remove after finishing
    });
}








function clearAll() {
    // 1. Clear all inputs
    document.querySelectorAll("input, textarea").forEach(el => el.value = "");

    // 2. Clear all previews
    document.getElementById("namePreview").innerText = "";
    document.getElementById("locationPreview").innerText = "";
    document.getElementById("phonePreview").innerText = "";
    document.getElementById("emailPreview").innerText = "";
    document.getElementById("githubPreview").innerText = "";
    document.getElementById("linkedinPreview").innerText = "";
    document.getElementById("aboutPreview").innerText = "";
    document.getElementById("collegeNamePreview").innerText = "";
    document.getElementById("coursePreview").innerText = "";
    document.getElementById("cgpaPreview").innerText = "";
    document.getElementById("studyPeriodPreview").innerText = "";
    document.getElementById("schoolNamePreview").innerText = "";
    document.getElementById("hscPreview").innerText = "";
    document.getElementById("skillsPreview").innerHTML = "";
    document.getElementById("projectsPreview").innerHTML = "";
    document.getElementById("achievementsPreview").innerHTML = "";
    document.getElementById("certificationsPreview").innerHTML = "";
    document.getElementById("courseworkPreview").innerText = "";

    // 3. Clear dynamic containers
    document.getElementById("projectContainer").innerHTML = "";
    document.getElementById("achievementsContainer").innerHTML = "";
    document.getElementById("certificationsContainer").innerHTML = "";

    // Reset dynamic counters
    projectCount = 0;
    achieveCount = 0;
    certCount = 0;

    // 4. Clear localStorage
    localStorage.clear();

    // 5. Optional alert
    alert("All fields and preview cleared!");
}

