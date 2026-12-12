import { useState } from "react";
import { useGSAP } from "@gsap/react";
import { resumeData } from "../constants/verticalBoxMaterial.jsx";
import { bottomToTop } from "../Animations/bottomToTop.js";

function Resume() {
  const { resumeImage, driveFileId, fileName, type, meta } = resumeData;
  const [previewFailed, setPreviewFailed] = useState(false);

  const previewUrl = driveFileId
    ? `https://drive.google.com/file/d/${driveFileId}/preview`
    : null;

  const showIframe = previewUrl && !previewFailed;

  useGSAP(() => {
    bottomToTop({
      targets: "#id-resume-wrapper > *"
    })
  }, []);

  return (
    <>
      <div
        id="id-resume-wrapper"
        className="resume-wrapper flex flex-col
        gap-1 h-full w-full">
        <div className="resume-preview-holder mx-auto w-full h-[70vh] max-w-full">
          {showIframe ? (
            <iframe
              src={previewUrl}
              className="w-full h-full border-0 rounded-md"
              title="Resume Preview"
              onError={() => setPreviewFailed(true)}
            />
          ) : resumeImage ? (
            <img
              src={resumeImage}
              alt="Resume Preview"
              className="block max-h-[70vh] max-w-full mx-auto rounded-md"
            />
          ) : (
            <div className="resume-placeholder">No Preview</div>
          )}
        </div>

        <div className="resume-title flex flex-col">
          <p className="text-primary-dark">{fileName}</p>
          <p className="text-gray-400 text-md">{type}</p>
        </div>

        <div className="resume-modification-info">
          <ul className="resume-modification-info-wrapper flex flex-col gap-1 text-sm">
            {meta.map((item, index) => (
              <li key={index} className="flex flex-row justify-between border-b-[0.2367px]">
                <span className="meta-label">{item.label}</span>{" "}
                {item.isLink ? (
                  <a
                    href={item.value}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="hover:text-primary-dark">
                      View / Download
                    </span>
                  </a>
                ) : (
                  <span className="meta-value">{item.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Resume;
