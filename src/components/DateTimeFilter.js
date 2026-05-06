import React, { useEffect, useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import dayjs from "dayjs";
import { StaticDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import Box from "@mui/system/Box";
import { Button, InputAdornment, Menu, TextField } from "@mui/material";
import { capitalizeWords } from "../extensions/utils/util-functions";
import * as Icon from "react-feather";
const DateTimeFilter = (props) => {
  const {
    params,
    setParams,
    dropdownOptions = ["date range"],
    dateshow = false
  } = props;
  const [showDateFilter, setShowDateFilter] = useState(dateshow || false);

  useEffect(() => {
    if (dateshow) {
      setShowDateFilter(dateshow)
    }
  }, [dateshow])

  return (
    // <Col sm="12" className="d-flex justify-content-end">
    <Box
      sx={{
        mb: 1,
        minWidth: 250,
        display: "flex",
        gap: 1,
        alignItems: "center",
      }}
    >
      <TextField
        name="select"
        select
        size="small"
        fullWidth
        sx={{ height: "40px" }}
        className="border border-text rounded-sm"
        value={showDateFilter ? "date range" : params.search ?? "all"}
        onChange={(e) => {
          // setShowDateFilter(e.target.value === "date range");
          if (e.target.value === "date range") {
            setShowDateFilter(true);
          } else {
            setParams((p) => ({
              ...p,
              search:
                e?.target?.value?.toLowerCase() === "all"
                  ? null
                  : e?.target?.value?.toLowerCase(),
              startDate: null,
              endDate: null,
            }));
            setShowDateFilter(false);
          }
        }}
        label="Select"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Icon.Filter size={12} />
            </InputAdornment>
          ),
        }}
      >
        {dropdownOptions.map((option) => (
          <MenuItem key={option} value={option?.toLocaleLowerCase()}>
            {capitalizeWords(option)}
          </MenuItem>
        ))}
      </TextField>

      {showDateFilter ? (
        <DateRange
          onSubmit={(e) =>
            setParams((p) => ({
              ...p,
              ...e,
              search: null,
            }))
          }
        />
      ) : null}
    </Box>
    // </Col>
  );
};
export default DateTimeFilter;

const DateRange = (props) => {
  const { onSubmit } = props;
  const [range, setRange] = useState({
    startDate: dayjs(),
    endDate: dayjs(),
  });
  const style = {
    "& .MuiPickersLayout-toolbar,.MuiPickersLayout-actionBar": {
      display: "none",
    },
  };

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box sx={{ position: "relative" }}>
      <Box width={200}>
        <Button
          sx={{ height: "40px" }}
          onClick={handleClick}
          className="cursor-pointer pr-1 text-center border border-text rounded-sm"
        // readOnly
        >
          {`${dayjs(range.startDate).format("DD-MM-YYYY")} - ${dayjs(
            range.endDate
          ).format("DD-MM-YYYY")}`}
        </Button>
      </Box>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
          <MenuItem
            sx={{
              "&.Mui-focusVisible": { backgroundColor: "transparent" },
              "&.MuiMenuItem-root:hover ": { backgroundColor: "transparent" },
              flexDirection: "column",
            }}
            disableGutters
            dense
            disableRipple
          >
            <Box sx={{ display: "flex" }}>
              <Box sx={{ py: 1, pl: 2 }}>
                Start Date: {range.startDate.format("DD-MM-YYYY")}
                <StaticDatePicker
                  value={range.startDate}
                  onChange={(startDate) =>
                    setRange((p) => ({ ...p, startDate }))
                  }
                  sx={style}
                />
              </Box>
              <Box sx={{ py: 1, pr: 2 }}>
                End Date: {range.endDate.format("DD-MM-YYYY")}
                <StaticDatePicker
                  value={range.endDate}
                  sx={style}
                  onChange={(endDate) =>
                    setRange((p) => ({ ...p, endDate: endDate }))
                  }
                  minDate={range.startDate}
                />
              </Box>
            </Box>
            <Box
              sx={{
                width: "100%",
                my: 1,
                px: 2,
                display: "flex",
                justifyContent: "flex-end",
                background: "Background.paper",
                alignItems: "center",
                gap: 2,
              }}
            >
              {dayjs(range.startDate).isAfter(dayjs(range.endDate)) && (
                <Box sx={{ color: "error.main" }}>Invalid range</Box>
              )}
              <Button
                onClick={handleClose}
                variant="outlined"
                color="error"
                size="small"
              >
                Cancel
              </Button>

              <Button
                variant="contained"
                color="success"
                onClick={() => {
                  onSubmit({
                    startDate: dayjs(range.startDate).format("YYYY-MM-DD"),
                    endDate: dayjs(range.endDate).format("YYYY-MM-DD"),
                  });
                  handleClose();
                }}
                disabled={dayjs(range.startDate).isAfter(dayjs(range.endDate))}
                size="small"
              >
                Confirm
              </Button>
              {/* <Icon.XCircle
                className="text-danger cursor-pointer"
                onClick={handleClose}
              /> */}
              {/* <Icon.CheckCircle
                className="text-success cursor-pointer"
                onClick={() => {
                  onSubmit(range);
                  handleClose();
                }}
              /> */}
            </Box>
          </MenuItem>
        </Menu>
      </LocalizationProvider>
    </Box>
  );
};
