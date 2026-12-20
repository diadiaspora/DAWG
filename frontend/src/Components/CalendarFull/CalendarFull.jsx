import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import "./CalendarFull.css";

export default function CalendarFull() {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr);
  };

  return (
    <div className="calendar-full">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        dayCellClassNames={(arg) =>
          selectedDate === arg.date.toLocaleDateString("en-CA")
            ? ["selected-date"]
            : []
        }
        initialView="dayGridMonth"
        firstDay={1}
        headerToolbar={{
          left: "prev",
          center: "title",
          right: "next",
        }}
        dateClick={handleDateClick}
        selectable={true}
        height="auto"
        fixedWeekCount={false}
        dayMaxEventRows={2}
      />

      {selectedDate && (
        <p className="calendar-selected-date">Selected date: {selectedDate}</p>
      )}
    </div>
  );
}
