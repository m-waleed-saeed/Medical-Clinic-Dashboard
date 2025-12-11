import { useState } from "react";
import { Button, Select, Drawer, Divider } from "antd";
import Form from "./Form";
import CalendarView from "./CalendarView";
import InfoModal from "@/components/InfoModal";

const doctorList = [
  { label: "Dr. Ahmad", value: "Ahmad" },
  { label: "Dr. Bilal", value: "Bilal" },
];

const appointmentTypes = [
  { label: "Genral", value: "Genral" },
  { label: "Specialist", value: "Specialist" },
  { label: "Surgical", value: "Surgical" },
];

const AppointmentPage = () => {
  const [openForm, setOpenForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [doctorFilter, setDoctorFilter] = useState(null);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);


  const handleAdd = () => {
    setEditingAppointment(null);
    setSelectedAppointment(null);
    setOpenForm(true);
  };

  const handleSave = (data) => {
    if (editingAppointment) {
      setAppointments((prev) =>
        prev.map((item) =>
          item.id === editingAppointment.id ? { ...data, id: item.id } : item
        ));
    } else {
      const newEvent = { ...data, id: Date.now().toString() };
      setAppointments((prev) => [...prev, newEvent]);
    }
    setOpenForm(false);
  };

  const handleEventClick = (event) => {
    const appt = appointments.find((a) => a.id === event.event.id);
    setSelectedAppointment(appt);
    setInfoModalOpen(true);
  };
  const handleEditFromModal = (appt) => {
    setEditingAppointment(appt);
    setOpenForm(true);
  };

  const filteredAppointments = doctorFilter ? appointments.filter((a) => a.doctor === doctorFilter) : appointments;
  return (
    <div className="p-3">
      <div className="bg-white p-3 rounded-md shadow-md flex">
        <div className="w-50 border-r p-2">
          <Button type="primary" className="h-11 w-full" size='large' onClick={handleAdd}>Add Appointment</Button>
          <Divider />
          <Select placeholder="Filter by Doctor" className="w-full!" allowClear options={doctorList} onChange={(val) => setDoctorFilter(val)} />
        </div>
        
        <div className="flex-1">
          <CalendarView events={filteredAppointments} onEventClick={handleEventClick} />
        </div>
      
      </div>
      
      <Drawer title={editingAppointment ? "Edit Appointment" : "Add Appointment"} placement="right" open={openForm} size={350} onClose={() => setOpenForm(false)}>
        <Form doctorList={doctorList} appointmentTypes={appointmentTypes} initialData={editingAppointment} onSave={handleSave} />
      </Drawer>
      
      <InfoModal open={infoModalOpen} onClose={() => setInfoModalOpen(false)} appointment={selectedAppointment} onEdit={handleEditFromModal} />
    </div>
  );
};

export default AppointmentPage;