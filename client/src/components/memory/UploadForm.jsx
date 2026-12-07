import { useState } from "react";
import Button from "../common/Button.jsx";

export default function UploadForm({ onDone }) {
  const [files, setFiles] = useState([]);
  return (
    <div className="flex flex-col gap-4">
      <label className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-line p-8 text-center hover:border-plum">
        <input type="file" accept="image/*" multiple hidden onChange={(e) => setFiles([...e.target.files])} />
        <strong>Choose photos</strong>
        <span className="text-sm text-muted">JPG or PNG, up to 10 MB each</span>
      </label>
      {files.map((f) => (
        <div key={f.name} className="flex gap-3">
          <img src={URL.createObjectURL(f)} alt="" className="size-20 rounded-lg object-cover" />
          <div className="flex flex-1 flex-col gap-2">
            <input className="input" placeholder="Caption" />
            <input className="input" type="date" />
          </div>
        </div>
      ))}
      <Button disabled={!files.length} onClick={onDone}>Save {files.length || ""} photo{files.length === 1 ? "" : "s"}</Button>
    </div>
  );
}
