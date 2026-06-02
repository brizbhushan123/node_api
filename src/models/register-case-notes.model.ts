import mongoose, { Document, Schema, Model, Types } from 'mongoose';

export interface IRegisterCaseNotes {
  authId: Types.ObjectId;
  caseId: Types.ObjectId;
  notes: string;
  dateOfIncident?: string;
  notesSupportDocs: string[];
  status: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IRegisterCaseNotesDocument extends IRegisterCaseNotes, Document {}

const caseNotesSchema = new Schema<IRegisterCaseNotesDocument>(
  {
    authId: { type: Schema.Types.ObjectId, ref: 'auth', required: true, index: true },
    caseId: { type: Schema.Types.ObjectId, ref: 'register_case', required: true, index: true },
    notes: { type: String, required: true },
    dateOfIncident: { type: String },
    notesSupportDocs: { type: [String], default: [] },
    status: { type: Number, default: 1 },
  },
  { timestamps: true, collection: 'register_case_notes' },
);

export const RegisterCaseNotesModel: Model<IRegisterCaseNotesDocument> =
  mongoose.model<IRegisterCaseNotesDocument>('register_case_notes', caseNotesSchema);
