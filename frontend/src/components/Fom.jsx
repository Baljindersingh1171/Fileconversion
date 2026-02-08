import { MdCloudUpload } from "react-icons/md";
import { useState } from "react";
import axios from "axios";
import { useDropzone } from 'react-dropzone';
import { useCallback } from "react";

export default function Form() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileType, setFileType] = useState("");
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback(files => {
    console.log("files",files[0]);
    setSelectedFile(files[0]);
  }
    , []
  )

  const{getRootProps, getInputProps, isDragActive} = useDropzone({ onDrop });

 

  function handleFileTypeChnage(e) {
    setFileType(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile); // MUST be "file"

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/api/convert",
        formData,
        {
          responseType: "blob", // 🔴 VERY IMPORTANT
        }
      );

      // Create download
      const blob = new Blob([response.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;
      a.download = selectedFile.name.replace(/\.docx$/i, ".pdf");
      a.click();

      window.URL.revokeObjectURL(url);
      console.log(url, a.download)
    } catch (err) {
      console.error(err);
      alert("Conversion failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-[30px]"
      >
        <div

        {...getRootProps()}
        
          className="flex items-center justify-center flex-col
                     min-w-[400px] p-6 border-2 border-dashed
                     rounded-lg cursor-pointer hover:bg-gray-50
                     min-h-[200px]"
        >
          <input
            {...getInputProps()}

            
          />

          <MdCloudUpload size={40} color="#2563eb" />
          {selectedFile && (
            <p className="mt-2 text-sm text-gray-700">
              {selectedFile.name}
            </p>
          )}
        </div>

        <div className="flex items-center gap-[20px]">
          <select
            className="outline-none border px-2 py-1"
            onChange={handleFileTypeChnage}
          >
            <option>Convert to</option>
            <option value="pdf">PDF</option>
          </select>

          <button
            type="submit"
            className={`bg-[#2563eb] text-white p-2 rounded-md cursor-pointer ${!selectedFile ? "bg-gray-400 cursor-not-allowed" : ""
              }`}
            disabled={!selectedFile || loading}
          >
            {loading ? "Converting..." : "Convert"}
          </button>
        </div>
      </form>
    </>
  );
}
