'use client'

import React, { useState } from 'react';
import Note from './note';
import { NoteModel } from '@/@types/note';
import 'bootstrap/dist/css/bootstrap.min.css';

type NoteListProps = {
  notes: NoteModel[];
  onDelete: (id: number) => void;
  loadNotes: () => void;
}

// @ts-ignore
const NoteList = ({ notes, onDelete, loadNotes }: NoteListProps): React.ReactElement => {
  const [newTitle, setNewTitle] = useState<string>('');
  const [newDescription, setNewDescription] = useState<string>('');
  const [newImportant, setNewImportant] = useState<boolean>(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);

  const handleAddNote = () => {
    const newNote = {
      title: newTitle,
      description: newDescription,
      important: newImportant,
    };

    fetch('/api/notes', { method: 'POST', body: JSON.stringify(newNote) }).then(() => {
      loadNotes();
      setNewTitle('');
      setNewDescription('');
      setNewImportant(false);
    });
  };

  const onMarkImportant = (_id: number): void => {
    fetch('/api/notes', { method: 'PUT', body: JSON.stringify({ _id, important: true }) })
  };

  const handleUpdateNote = (_id: number,
                            updatedTitle: string,
                            updatedDescription: string,
                            updatedImportant: boolean) => {
    fetch('/api/notes', { method: 'PUT', body: JSON.stringify({
        _id,
        title: updatedTitle,
        description: updatedDescription,
        important: updatedImportant
      }) })
      .then(() => {
        loadNotes();
      })
    setEditingNoteId(null);
    setNewTitle('');
    setNewDescription('');
    setNewImportant(false);
  };

  return (
    <div className='container '>
      <div className="row mb-3">
        <div className="col">
          <input
            type="text"
            className="form-control"
            placeholder="Note Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
        </div>
        <div className="col">
          <input
            type="text"
            className="form-control"
            placeholder="Note Description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
        </div>

      </div>
      <div className="row mb-3">
        <div className="col">
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="importantCheck"
              checked={newImportant}
              onChange={(e) => setNewImportant(e.target.checked)}
            />
            <label className="form-check-label"
                   htmlFor="importantCheck">
              Mark as Important
            </label>
          </div>
        </div>
        <div className="col">
          {editingNoteId ? (
            <button
              className="btn btn-success"
              onClick={() => handleUpdateNote(
                editingNoteId,
                newTitle,
                newDescription,
                newImportant)}
            >
              Save
            </button>
          ) : (
            <button className="btn btn-primary"
                    onClick={handleAddNote}>
              Add Note
            </button>
          )}
        </div>
      </div>
      <div className="row">
        {notes.map((note: any) => (
          <div key={note._id} className="col-md-4 mb-3">
            <Note
              note={note}
              onMarkImportant={onMarkImportant}
              onDelete={onDelete}
              onEdit={() => {
                setNewTitle(note.title);
                setNewDescription(note.description);
                setNewImportant(note.important);
                setEditingNoteId(note._id);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoteList;
