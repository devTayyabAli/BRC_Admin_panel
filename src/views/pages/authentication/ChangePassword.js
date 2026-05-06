import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import * as Icon from "react-feather";
import {
  //   Button,
  TextField,
  Grid,
  Box,
  Card,
  CardHeader,
  Divider,
  CardContent,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Button } from "reactstrap";
import api from "../../../authServices/axios-config/api";
import { toast } from "react-hot-toast";
import { history } from "../../../history";

const PasswordChangePage = () => {
  const initialValues = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };
  const CustomLabel = (props) => {
    return (
      <Box
        sx={(theme) => {
          return {
            paddingX: 1,
            background: theme.palette.background.paper,
            backgroundImage: `linear-gradient(#ffffff0d, #ffffff0d)`,
          };
        }}
      >
        {props.label}
      </Box>
    );
  };
  const validationSchema = Yup.object().shape({
    currentPassword: Yup.string().required("Current password is required"),
    newPassword: Yup.string()
      .required("New password is required")
      .min(8, "Password must be at least 8 characters long")
      .matches(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=`~\[\]{};':"\\|,.<>\/?])/,
        "Password must include at least one uppercase, one lowercase, one digit, and one special character"
      ),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
      .required("Please confirm your new password"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await api.post("/admin/change-password", {
        oldPassword: values.currentPassword,
        password: values.newPassword,
      });
      toast.success("Password Updated Successfully");
      history.push("/dashboard");
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
    }
    setSubmitting(false);
  };

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const toggleShowCurrentPassword = () => {
    setShowCurrentPassword(!showCurrentPassword);
  };

  const toggleShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const toggleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <Grid container justify="center" bgcolor={"background.main"} p={2}>
      <Card sx={{ width: "100%" }}>
        <CardHeader
          sx={{ textAlign: "center", py: 2, fontSize: 30 }}
          title="Change Password"
        />
        <Divider sx={{ m: "0 !important" }} />
        <CardContent>
          <Grid item xs={12} md={6} p={1}>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, errors, touched }) => {
                return (
                  <Form>
                    <Grid container spacing={2}>
                      <Grid item xs={12} mt={2}>
                        <Field
                          name="currentPassword"
                          as={TextField}
                          label={<CustomLabel label="Current Password" />}
                          type={showCurrentPassword ? "text" : "password"}
                          fullWidth
                          size="small"
                          variant="outlined"
                          error={
                            !!errors.currentPassword && touched.currentPassword
                          }
                          //   helperText={<ErrorMessage name="currentPassword" />}
                          sx={{
                            "&.MuiTextField-root": {
                              border: `1px solid ${
                                Boolean(
                                  errors.currentPassword &&
                                    touched.currentPassword
                                )
                                  ? "#f44336"
                                  : "#484C50"
                              }`,
                              borderRadius: 1,
                            },
                          }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={toggleShowCurrentPassword}
                                  edge="end"
                                >
                                  {showCurrentPassword ? (
                                    <Icon.EyeOff size={18} />
                                  ) : (
                                    <Icon.Eye size={18} />
                                  )}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                        {!!errors.currentPassword &&
                          touched.currentPassword && (
                            <p
                              style={{
                                fontSize: "0.75rem",
                                color: "#f44336",
                                padding: "0",
                                margin: "0",
                              }}
                            >
                              {errors.currentPassword}
                            </p>
                          )}
                      </Grid>
                      <Grid item xs={12}>
                        <Field
                          name="newPassword"
                          as={TextField}
                          label={<CustomLabel label="New Password" />}
                          size="small"
                          type={showNewPassword ? "text" : "password"}
                          fullWidth
                          variant="outlined"
                          error={!!errors.newPassword && touched.newPassword}
                          //   helperText={<ErrorMessage name="newPassword" />}
                          sx={{
                            "&.MuiTextField-root ": {
                              border: `1px solid ${
                                Boolean(
                                  errors.newPassword && touched.newPassword
                                )
                                  ? "#f44336"
                                  : "#484C50"
                              }`,
                              borderRadius: 1,
                            },
                          }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={toggleShowNewPassword}
                                  edge="end"
                                >
                                  {showNewPassword ? (
                                    <Icon.EyeOff size={18} />
                                  ) : (
                                    <Icon.Eye size={18} />
                                  )}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                        {!!errors.newPassword && touched.newPassword && (
                          <p
                            style={{
                              fontSize: "0.75rem",
                              color: "#f44336",
                              margin: "0",
                              padding: "0",
                            }}
                          >
                            {errors.newPassword}
                          </p>
                        )}
                      </Grid>
                      <Grid item xs={12}>
                        <Field
                          name="confirmPassword"
                          as={TextField}
                          label={<CustomLabel label="Confirm Password" />}
                          size="small"
                          type={showConfirmPassword ? "text" : "password"}
                          fullWidth
                          variant="outlined"
                          error={
                            !!errors.confirmPassword && touched.confirmPassword
                          }
                          //   helperText={<ErrorMessage name="confirmPassword" />}
                          sx={{
                            "&.MuiTextField-root": {
                              border: `1px solid ${
                                Boolean(
                                  errors.confirmPassword &&
                                    touched.confirmPassword
                                )
                                  ? "#f44336"
                                  : "#484C50"
                              }`,
                              borderRadius: 1,
                            },
                          }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={toggleShowConfirmPassword}
                                  edge="end"
                                >
                                  {showConfirmPassword ? (
                                    <Icon.EyeOff size={18} />
                                  ) : (
                                    <Icon.Eye size={18} />
                                  )}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                        {!!errors.confirmPassword &&
                          touched.confirmPassword && (
                            <p
                              style={{
                                fontSize: "0.75rem",
                                color: "#f44336",
                                padding: "0",
                                margin: "0",
                              }}
                            >
                              {errors.confirmPassword}
                            </p>
                          )}
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          type="submit"
                          //   variant="contained"
                          color="primary"
                          //   size="md"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Submitting..." : "Submit"}
                        </Button>
                      </Grid>
                    </Grid>
                  </Form>
                );
              }}
            </Formik>
          </Grid>
        </CardContent>
      </Card>
    </Grid>
  );
};

export default PasswordChangePage;
