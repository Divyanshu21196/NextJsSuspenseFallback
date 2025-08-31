
import React from 'react';

const NotesList = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/Notes`, { cache: 'no-store' });
  const notes = await res.json();

  return (
    <div>
      <h2>Notes</h2>
      <ul>
        {(notes || []).map((note, idx) => (
          <li key={idx}>
            <strong>{note.title}</strong> <br />
            {note.description} <br />
            <em>{note.date}</em> <br />
            Status: {note.status}
          </li>
        ))}
      </ul>
    </div>
  );
};


export default NotesList;
