'use client'
import React, {useEffect, useState} from 'react';
import NoteList from '../components/noteList';
import { NoteModel } from '@/@types/note';
import 'bootstrap/dist/css/bootstrap.min.css';

const IndexPage = (): React.ReactElement => {
  const [notes, setNotes] = useState<NoteModel[]>([]);

  useEffect(() => {
    loadNotes();
  }, []);

  const deleteNote = (_id: number) => {
    fetch('/api/notes', { method: 'DELETE', body: JSON.stringify({ _id }) })
      .then(() => loadNotes());
  };

  const loadNotes = () => {
    try {
      fetch('/api/notes').then(res => res.json()).then(data => setNotes(data));
    } catch (error) {
      console.log(error);
    }
  }


  return (
    <div className="container col-md-9 mb-3
             mt-5 bg-light border border-dark">
      <div className="col text-center">
        <h2 className='text-success mt-3'>
          GeekForGeeks
        </h2>
        <h4>Note Taking App</h4>
      </div>
      <NoteList notes={notes}
                onDelete={deleteNote}
                loadNotes={loadNotes}/>
    </div>
  );
};

export default IndexPage;