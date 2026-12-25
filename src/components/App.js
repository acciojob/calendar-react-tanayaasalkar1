
import React, { useState } from "react";

function App() {
  const [month, setMonth] = useState(0);
  const [year, setYear] = useState(2026);
  const [isEditing, setIsEditing] = useState(false);

  const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  // Calculate calendar details
  const totalDays = new Date(year, month + 1, 0).getDate();
  const startingDay = new Date(year, month, 1).getDay();

  // Create dates
  const dates = [];

  for (let i = 0; i < startingDay; i++) {
    dates.push("");
  }

  for (let i = 1; i <= totalDays; i++) {
    dates.push(i);
  }

  // Previous month
  function prevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  // Next month
  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  return (
    <div>
      <h1>Calendar</h1>

      <select
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
      >
        {months.map((m, index) => (
          <option value={index} key={m}>{m}</option>
        ))}
      </select>

      {/* Double click to edit year */}
      {isEditing ? (
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          onBlur={() => setIsEditing(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setIsEditing(false);
            }
          }}
        />
      ) : (
        <h2 onDoubleClick={() => setIsEditing(true)}>
          {year}
        </h2>
      )}

      <button onClick={prevMonth}>Previous Month</button>
      <button onClick={nextMonth}>Next Month</button>

      <button onClick={() => setYear(year - 1)}>Previous Year</button>
      <button onClick={() => setYear(year + 1)}>Next Year</button>

      <table border="1">
        <thead>
          <tr>
            <th>Sun</th>
            <th>Mon</th>
            <th>Tue</th>
            <th>Wed</th>
            <th>Thu</th>
            <th>Fri</th>
            <th>Sat</th>
          </tr>
        </thead>

        <tbody>
          {Array.from(
            { length: Math.ceil(dates.length / 7) },
            (_, row) => (
              <tr key={row}>
                {dates.slice(row * 7, row * 7 + 7).map((date, index) => (
                  <td key={index} style={{ padding: "15px" }}>
                    {date}
                  </td>
                ))}
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
