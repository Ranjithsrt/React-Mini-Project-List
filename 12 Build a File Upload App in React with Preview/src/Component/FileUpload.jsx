import { useState } from "react";

const FileUpload = () => {
  const [files, setFiles] = useState([]);
 

  // handle file select
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const fileWithPreview = selectedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setFiles((prev) => [...prev, ...fileWithPreview]);
  };

  // remove file
  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">📁 File Upload with Preview</h2>

      {/* Upload Input */}
      <input
        type="file"
        multiple
        className="form-control mb-4"
        onChange={handleFileChange}
      />

      {/* Preview Section */}
      <div className="row">
        {files.map((item, index) => (
          <div className="col-md-3 mb-3" key={index}>
            <div className="card shadow-sm">
              <img
                src={item.preview}
                alt="preview"
                className="card-img-top"
                height="180"
                style={{ objectFit: "cover" }}
              />

              <div className="card-body text-center">
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFile(index)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileUpload;
