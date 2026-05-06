import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Button,
  Modal,
  ModalFooter,
  ModalHeader,
  ModalBody,
  Col,
} from "reactstrap";
import DataTable from "react-data-table-component";
import * as Icon from "react-feather";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  getStakeHistory,
  getUserStakingList,
} from "../../../redux/actions/users/usersActions";
import Tooltip from "@mui/material/Tooltip";


import { Box } from "@mui/material";



const TicketMediaDetails = ({ TicketByIdError, TicketByIdData }) => {
  const [data, setData] = useState([]);
  const [isRewardsModalOpen, setIsRewardsModalOpen] = useState(false);
  const [params, setParams] = useState({ limit: 10, page: 1 });
  const { userStakingLoading, userStakingData, userStakingError } = useSelector(
    (state) => state.users.usersReducer
  );

  const singleTicketData = TicketByIdData?.data;
  const customizer = useSelector((state) => state.customizer.customizer);



  const dispatch = useDispatch();
  const { id } = useParams();


  useEffect(() => {
    dispatch(getUserStakingList({ params, userId: id }));
  }, [dispatch, id, params]);

  const images = singleTicketData?.picturesOrVideos?.filter(item => item?.type === "image") || [];
  const videos = singleTicketData?.picturesOrVideos?.filter(item => item?.type === "video") || [];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const handleVideoPrev = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex === 0 ? videos.length - 1 : prevIndex - 1));
  };

  const handleVideoNext = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex === videos.length - 1 ? 0 : prevIndex + 1));
  };



  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Media</CardTitle>
        </CardHeader>
        <CardBody>
        {
            images.length>0 &&
            <>
              <CardTitle>Images</CardTitle>
              <br />

              <div id="carouselExampleIndicators" className="carousel slide" style={{ width: "50%" }}>
                <ol className="carousel-indicators">
                  {images.map((_, index) => (
                    <li
                      key={`indicator-${index}`}
                      className={index === currentIndex ? 'active' : ''}
                      onClick={() => setCurrentIndex(index)}
                    />
                  ))}
                </ol>
                <div className="carousel-inner">
                  {images.map((image, index) => (
                    <div
                      key={`slide-${index}`}
                      className={`carousel-item ${index === currentIndex ? 'active' : ''}`}
                    >
                      <img
                        src={image?.url}
                        alt={`Slide ${index + 1}`}
                        style={{
                          height: "25rem",
                          width: "100%",
                          borderRadius: "15px",
                        }}
                      />
                    </div>
                  ))}
                </div>
                <a
                  className="carousel-control-prev"
                  role="button"
                  onClick={handlePrev}
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="sr-only">Previous</span>
                </a>
                <a
                  className="carousel-control-next"
                  role="button"
                  onClick={handleNext}
                >
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="sr-only">Next</span>
                </a>
              </div>

            </>
          }
          <br />
          <br />

          <CardTitle>Videos</CardTitle>
          <br />

          <div id="carouselExampleIndicators" className="carousel slide" style={{ width: "50%" }}>
            {/* <ol className="carousel-indicators">
              {images.map((_, index) => (
                <li
                  key={`indicator-${index}`}
                  className={index === currentIndex ? 'active' : ''}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </ol> */}
            <div className="carousel-inner">

              {videos?.map((item, index) => (
                <div
                  key={`slide-${index}`}
                  className={`carousel-item ${index === currentVideoIndex ? 'active' : ''}`}
                >

                  <video
                    controls
                    src={item?.url}
                    muted
                    loop
                    onPlay={(e) => e.stopPropagation()}
                    // poster="http://localhost:8000/uploads/media/media-1729757235424-62040682.jpg"
                    style={{ width: "100%", height: "25rem" }}
                  />
                </div>
              ))
              }

            </div>
            {/* <a
              className="carousel-control-prev"
              role="button"
              onClick={handleVideoPrev}
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="sr-only">Previous</span>
            </a>

            <a
              className="carousel-control-next"
              role="button"
              onClick={handleVideoNext}
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="sr-only">Next</span>
            </a> */}
          </div>
        </CardBody>

      </Card>


    </>
  );
};
export default TicketMediaDetails;

