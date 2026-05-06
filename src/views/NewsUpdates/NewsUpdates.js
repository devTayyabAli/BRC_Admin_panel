import React, { useEffect, useState } from 'react'
import { Button, Card, CardBody, CardHeader, CardTitle, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap'
import DropzoneAccept from '../../extensions/dropzone/DropzoneAccept'
import Uploader from '../../extensions/dropzone/Dropzone'
import { Box, Typography } from '@mui/material'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { addBannerApi, deleteBannerApi, getBannerApi } from '../../redux/actions/users/usersActions'
import * as Icon from "react-feather";

export default function NewsUpdates() {
    const dispatch = useDispatch();
    const [files, setFiles] = useState([])
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

    const { getNewsBannerLoading, getNewsBannerData, getNewsBannerError } = useSelector(
        (state) => state.users.usersReducer
    );
    const onSubmit = async () => {
        const formData = new FormData();

        // Correct: Append each file to the formData
        for (let i = 0; i < files.length; i++) {
            formData.append('mediaFiles', files[i]);
        }

        try {
            const res = await dispatch(addBannerApi(formData));
            if (res.payload.success) {
                toast.success(res.payload.message)

            }
        } catch (error) {
            console.error("Error submitting ticket:", error);
        }
    };
    useEffect(() => {
        dispatch(getBannerApi());
    }, [])
    return (
        <React.Fragment>

            <Card>
                <CardHeader>
                    <CardTitle>Add news Banner</CardTitle>

                </CardHeader>
                <CardBody>
                    <DropzoneAccept files={files} setFiles={setFiles} banner={getNewsBannerData} setIsStatusModalOpen={setIsStatusModalOpen} />

                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                        <Button
                            className="mr-1 mb-1"
                            color="primary"
                            type="submit"
                            onClick={() => onSubmit()}
                        >
                            Save Changes
                        </Button>

                    </Box>


                </CardBody>
            </Card>
            <Modal
                isOpen={Boolean(isStatusModalOpen)}
                toggle={() => setIsStatusModalOpen(false)}
                className="modal-dialog-centered"
            >
                <ModalHeader
                    toggle={() => setIsStatusModalOpen(false)}
                    className={
                        // isStatusModalOpen?.status === "active" ? "bg-danger" : "bg-success"
                        "bg-warning"
                    }
                >
                    Confirmation
                </ModalHeader>
                <ModalBody className="d-flex flex-column align-items-center justify-content-center">
                    <Icon.AlertTriangle size={50} className="text-warning" />
                    <p>
                        {` Are you sure to Delete news Banner`}

                    </p>


                </ModalBody>
                <ModalFooter>
                    <Button
                        color="primary"
                        onClick={() => {
                            setIsStatusModalOpen(false);
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        color={
                            // isStatusModalOpen?.status === "active" ? "danger" : "success"
                            "warning"
                        }
                        onClick={() => {
                            dispatch(deleteBannerApi(getNewsBannerData?.data[0]?._id))
                            URL.revokeObjectURL(isStatusModalOpen.preview)
                            setFiles([])
                            setIsStatusModalOpen(false);
                        }}
                    >
                        Delete
                    </Button>
                </ModalFooter>
            </Modal>
        </React.Fragment>
    )
}
