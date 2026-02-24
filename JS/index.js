let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.header .nav');
let header = document.querySelector('.header');

menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');

    if (window.scrollY > 0) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
}


// email js

emailjs.init("4UdMmp7yno_PLg_ip");

document.getElementById("form").addEventListener("submit", function (e) {

    e.preventDefault();

    const templateParams = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value,
    };

    emailjs.send("service_uqd91hi", "template_txd9pjb", templateParams)
        .then(() => {
            alert("Email sent successfully!");
            document.getElementById("form").reset();
        })
        .catch((error) => {
            console.log(error);
            alert("Failed to send email");
        });

});


// doctor js

const doctors = [
    { name: "Dr.Pratiksha A", specialty: "Cosmetic Dentist & Chief Dental Surgeon" },
    { name: "Dr.Suhas K", specialty: "Oral & Maxillofacial Surgeon & Implantologist" },
    { name: "Dr. Vinod Kumar", specialty: "Oral Medicine & Radiologist" },
    { name: "Dr. Abhiram C", specialty: "Orthodnetist & Asst Professor" },
    { name: "Dr. Amruth P", specialty: "Prosthodontist" },
    { name: "Dr. Srikar C", specialty: "Endodontist" },
    { name: "Dr. Arvind R", specialty: "Periodentist & Asst Professor" },
    { name: "Dr.Somya Sinha", specialty: "Pedodontist" },
    { name: "Dr.Satyajit T", specialty: "Oral Pathologist" },


];

const container = document.getElementById("doctorsContainer");

doctors.forEach(doctor => {
    const card = document.createElement("div");
    card.className = "doctor-card";

    card.innerHTML = `
       
        <h3>${doctor.name}</h3>
        <p>${doctor.specialty}</p>
    `;

    container.appendChild(card);
});
