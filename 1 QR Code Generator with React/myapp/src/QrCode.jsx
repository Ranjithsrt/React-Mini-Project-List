import { useState } from "react";
import "./QrCode.css";
const QrCode = () => {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  // const [qrData, setQrData] = useState("Ranjith");
  const [qrData, setQrData] = useState("https://www.google.com");
  const [qrSize, setQrSize] = useState(150);

 // generate QR code

 // fetch data from api


  const generateQr = async () => {
    // alert("QR code generated successfully");

    // set loading to true
    setLoading(true);

    // fetch data from api
    try {
      // const url = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Ranjith";

      // const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrData}x${qrData}&data=${qrData}`;

      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;

      const response = await fetch(url);
      const data = await response.blob();
      setImg(URL.createObjectURL(data));
    } catch (error) {
      // handle error
      console.log("Error generating QR code", error);
    } finally {
      // set loading to false
      setLoading(false);
    }
  };

  // download QR code

   const downloadQr = () => {
     // fetch the image using its URL (img)
     fetch(img)
       // convert response into file data (blob = image/file)
       .then((res) => res.blob())
       .then((blob) => {
         // create a temporary <a> (anchor) tag
         const link = document.createElement("a");

         // convert blob data into a usable image URL
         link.href = URL.createObjectURL(blob);

         // set the name of the downloaded file
         link.download = "qr_code.png";

         // add the link to the webpage
         document.body.appendChild(link);

         // automatically click the link to start download
         link.click();

         // remove the link after download (cleanup)
         document.body.removeChild(link);
       }).catch((error) => {
         // handle error
         console.log("Error downloading QR code", error);
       })
   };

  return (
    <div className="app-container flex flex-col justify-center items-center h-screen">

      {/* heading */}

      <h1 className="text-3xl font-bold text-black-600 uppercase my-3 ">
        QR Code Generator
      </h1>

      {/* image loading indicator */}

      {loading && (
        <p className="text-[10px] text-black-600 uppercase my-3 ">
          Generating QR Code please wait...
        </p>
      )}

      {/* image is not empty then show image  */}

      {img && <img src={img} alt="qr code" className="w-100 h-100" />}

      <div className="input-container flex flex-col justify-center items-center gap-4 mt-5">
        <label htmlFor="dataInput" className="input-label text-blue-600 w-100 ">
          Data for QR Code
        </label>
        <input
          type="text"
          placeholder="Enter data for qr code"
          className="border-0 outline-0 ring-1 ring-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-600 p-2 w-100 placeholder:text-gray-400 placeholder:uppercase placeholder:text-[13px] hover:placeholder:text-black"
          value={qrData}
          onChange={(e) => setQrData(e.target.value)}
        />
        <label
          htmlFor="dataInput"
          className="input-label text-blue-600 w-100  "
        >
          Image size (E.g. 150)
        </label>
        <input
          type="text"
          placeholder="Enter image size"
          className="border-0 outline-0 ring-1 ring-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-600 p-2 w-100  placeholder:text-gray-400 placeholder:uppercase placeholder:text-[13px] 

          hover:placeholder:text-black
          "
          value={qrSize}
          onChange={(e) => setQrSize(e.target.value)}
        />
        <div className="flex flex-row justify-start gap-4">
          <button
            className="border-2 p-2 bg-blue-600 text-white border-none rounded hover:bg-blue-800 duration-300 transition-all
          
          "
            disabled={loading}
            onClick={generateQr}
          >
            Generate Qr code
          </button>
          <button
            className="border-2 p-2 bg-green-600 text-white border-none rounded hover:bg-green-800 duration-300 transition-all"
            onClick={downloadQr}
          >
            Download Qr code
          </button>
        </div>
      </div>
      <p className="text-sm mt-4">
        Disigned and Developed by{" "}
        <span className="text-blue-600">Abdul Rehman</span>
      </p>
    </div>
  );
};

export default QrCode;

/*

qr code url = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Ranjith";

scan qr code url : https://scanqr.org/

state :

img
loading
size
qrData

Event :

click event

buttons :
Generate Qr code
Download Qr code


*/
