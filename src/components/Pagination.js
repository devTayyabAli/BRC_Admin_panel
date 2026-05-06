import React from "react";
import { Box } from "@mui/material";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import IconButton from "@mui/material/IconButton";

function TablePaginationActions(props) {
  const {
    rowCount = 0,
    currentPage = 0,
    rowsPerPage = 0,
    onChangePage,
    hasNextPage = false,
    hasPrevPage = false,
    nextPage = 0,
    totalItems = 0,
    prevPage = 0,
    limit = 10,
    theme = "light",
    totalPages = 0,
  } = props;
  const handleFirstPageButtonClick = () => {
    onChangePage(1);
  };

  function getNumberOfPages(totalItems, itemsPerPage) {
    return Math.ceil(totalItems / itemsPerPage);
  }

  const handleBackButtonClick = () => {
    onChangePage(prevPage ?? 1);
  };

  const handleNextButtonClick = () => {
    onChangePage(nextPage);
  };

  const handleLastPageButtonClick = () => {
    // onChangePage(getNumberOfPages(totalItems, rowsPerPage));
    onChangePage(totalPages || getNumberOfPages(totalItems, rowsPerPage));
  };
  const iconColor = (disabled) => {
    if (theme === "dark") {
      if (disabled) {
        return "gray";
      } else {
        return "white";
      }
    } else {
      return "inherit";
    }
  };
  return (
    <Box className="d-flex justify-content-end align-items-center">
      <Box className="small">
        {`${(currentPage - 1) * limit + 1}-${
          (currentPage - 1) * limit + rowCount
        } 
        of ${totalItems || rowCount}`}
      </Box>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={!hasPrevPage}
        aria-label="first page"
      >
        <FirstPageIcon sx={{ color: iconColor(!hasPrevPage) }} />
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={!hasPrevPage}
        aria-label="previous page"
      >
        <KeyboardArrowLeft sx={{ color: iconColor(!hasPrevPage) }} />
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={!hasNextPage}
        aria-label="next page"
      >
        <KeyboardArrowRight sx={{ color: iconColor(!hasNextPage) }} />
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={!hasNextPage}
        aria-label="last page"
      >
        <LastPageIcon sx={{ color: iconColor(!hasNextPage) }} />
      </IconButton>
    </Box>
  );
}
export default TablePaginationActions;
