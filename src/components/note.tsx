'use client'

import { FaTrash, FaEdit, FaStar } from 'react-icons/fa';
import { NoteModel } from '@/@types/note';
import 'bootstrap/dist/css/bootstrap.min.css';

type NoteProps = {
  note: NoteModel;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
  onMarkImportant: (id: number) => void;
}

// @ts-ignore
const Note = ({ note, onDelete, onEdit, onMarkImportant }: NoteProps): React.ReactElement => {
  const { _id, title, description, important } = note;

  return (
    <div className={`card ${important ? 'border-dark' : 'border-dark'} 
						mb-3`} style={{ maxWidth: '18rem' }}>
      <div className="card-body d-flex justify-content-between
							align-items-center">
        <div>
          <FaStar className={`me-2
		${important ? 'text-warning' : 'text-secondary'} `}
                  onClick={() => onMarkImportant(_id)} />
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
        </div>
        <div>
          <button className="btn me-2 text-danger"
                  onClick={() => onDelete(_id)}
                  style={{ backgroundColor: 'none', fontSize: '1rem' }}>
            <FaTrash style={{ fontSize: '1rem' }} />
          </button>
          <button className="btn text-primary"
                  onClick={() => onEdit(_id)}
                  style={{ backgroundColor: 'none' }}>
            <FaEdit style={{ fontSize: '1rem' }} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Note;
