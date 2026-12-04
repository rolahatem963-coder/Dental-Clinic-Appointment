const form = document.getElementById("bookingForm");

if (form) {
  form.addEventListener("submit", () => {
    const data = {
      name: patientName.value,
      phone: patientPhone.value,
      doctor: doctorSelect.value,
      date: appointmentDate.value,
      time: appointmentTime.value
    };
    localStorage.setItem("booking", JSON.stringify(data));
  });
}

const saved = JSON.parse(localStorage.getItem("booking"));
if (saved && document.getElementById("showName")) {
  showName.textContent = saved.name;
  showPhone.textContent = saved.phone;
  showDoctor.textContent = saved.doctor;
  showDate.textContent = saved.date;
  showTime.textContent = saved.time;

  confirmBtn.onclick = () => {
    statusMessage.textContent = "Appointment confirmed!";
    localStorage.removeItem("booking");
  };

  cancelBtn.onclick = () => {
    statusMessage.textContent = "Appointment canceled.";
    localStorage.removeItem("booking");
  };
}
