import React, { useState, useEffect } from "react"
import {
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap"
import { useDropzone } from "react-dropzone"
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { deleteBannerApi } from "../../redux/actions/users/usersActions";

function DropzoneAccepted(props) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  let { files, setFiles, banner,setIsStatusModalOpen } = props
      const dispatch = useDispatch();
  console.log("banner",banner?.data[0]?._id)

  // Set initial file from banner data
  useEffect(() => {
    if (banner?.data[0]?.picture[0]?.url) {
      const initialFile = {
        preview: banner.data[0].picture[0].url,
        name: "banner-image", // You can give it a default name
      };
      setFiles([initialFile]);
    }
  }, [banner, setFiles]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: "image/jpeg, image/png",
    maxFiles: 1, // Only allow one file
    onDrop: acceptedFiles => {
      // Revoke the object URL of the previous file to free up memory
      if (files.length > 0) {
        URL.revokeObjectURL(files[0].preview)
      }

      setFiles(
        acceptedFiles.map(file =>
          Object.assign(file, {
            preview: URL.createObjectURL(file)
          })
        )
      )
    }
  })

  const handleRemoveFile = fileToRemove => {
    setIsStatusModalOpen(fileToRemove)
    // Revoke the object URL to free up memory before removing the file state

  }

  const togglePreview = (file = null) => {
    setSelectedFile(file)
    setIsPreviewOpen(!isPreviewOpen)
  }

  const thumbs = files?.map(file => (
    <div className="dz-thumb" key={file.name}>
      <div className="dz-thumb-inner" style={{ position: "relative" }}>
        <img
          src={file.preview}
          className="dz-img"
          alt={file.name}
          onClick={() => togglePreview(file)}
          style={{ cursor: "pointer", width: "200px", height: "200px" }}
        />
        <button
          onClick={e => {
            e.stopPropagation()
            handleRemoveFile(file)
          }}
          style={{
            position: "absolute",
            top: "5px",
            right: "5px",
            background: "rgba(0, 0, 0, 0.5)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "24px",
            height: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontWeight: "bold"
          }}
          title="Remove file"
        >
          <RiDeleteBin6Line />
        </button>
      </div>
    </div>
  ))

  useEffect(
    () => () => {
      // Make sure to revoke the data uris to avoid memory leaks
      files.forEach(file => {
        // Only revoke if it's a blob URL
        if (file.preview.startsWith('blob:')) {
          URL.revokeObjectURL(file.preview)
        }
      });
    },
    [files]
  )

  return (
    <section className="pb-1">
      <div {...getRootProps({ className: "dropzone" })}>
        <input {...getInputProps()} />
        <p className="mx-1">
          <em>
            (Only *.jpeg, *.png, *.jpg and *.gif files are accepted. Only one images
            will be accepted)
          </em>
        </p>
      </div>
      <aside className="thumb-container mt-2 d-flex flex-wrap">{thumbs}</aside>

      {selectedFile && (
        <Modal isOpen={isPreviewOpen} toggle={() => togglePreview()}>
          <ModalHeader toggle={() => togglePreview()}>
            {selectedFile.name}
          </ModalHeader>
          <ModalBody>
            <img
              src={selectedFile.preview}
              alt={selectedFile.name}
              style={{ width: "100%" }}
            />
          </ModalBody>
        </Modal>
      )}
    </section>
  );
}

const DropzoneAccept = ({ files, setFiles, banner,setIsStatusModalOpen }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload an Image or GIF</CardTitle>
      </CardHeader>
      <CardBody>
        <DropzoneAccepted
          files={files}
          setFiles={setFiles}
          banner={banner}
          setIsStatusModalOpen={setIsStatusModalOpen}
        />
      </CardBody>
    </Card>
  )
}

export default DropzoneAccept;