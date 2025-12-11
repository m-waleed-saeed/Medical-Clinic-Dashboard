import { useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";

const CalendarView = ({ events, onEventClick }) => {
  const calendarRef = useRef();
  console.log("Appointments:", events);

  const formattedEvents = events.map((a) => ({
    id: a.id,
    title: `${a.patientName} (${a.appointmentType})`,
    start: a.startTime,
    end: a.endTime,
    color: "#52c41a",
  }));

  return (
    <FullCalendar ref={calendarRef} plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]} initialView="dayGridMonth" headerToolbar={{ left: "prev,next", center: "title", right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek", }} eventTimeFormat={{ hour: 'numeric', minute: '2-digit', meridiem: 'short' }} events={formattedEvents} eventClick={onEventClick} dayMaxEventRows={3} dayMaxEvents={3} height="80vh" />
  );
};

export default CalendarView;