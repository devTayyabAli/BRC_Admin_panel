import React, { useState } from "react";
import { CardBody, FormGroup, Form, Label, Spinner } from "reactstrap";

// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
import { Mail, Lock, Check } from "react-feather";
import { loginAction } from "../../../../redux/actions/auth/loginActions";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";
import { Button, IconButton, InputAdornment, OutlinedInput } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const LoginForm = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const { loginLoading, loginError } = useSelector((state) => state.auth.login);

  return (
    <React.Fragment>
      <CardBody className="pt-1">
        <Formik
          initialValues={{
            userName: "",
            password: "",
          }}
          validationSchema={Yup.object({
            userName: Yup.string().required("This field is required."),
            password: Yup.string().required("This field is required."),
          })}
          onSubmit={(values) => {
            dispatch(
              loginAction({
                userName: values.userName,
                password: values.password,
              })
            );
          }}
        >
          {(formik) => (
            <Form onSubmit={formik.handleSubmit}>
              <FormGroup className="form-label-group position-relative has-icon-left">
                <OutlinedInput
                  sx={{ border: "1px solid lightGrey" }}
                  fullWidth
                  size="small"
                  startAdornment={
                    <InputAdornment position="start">
                      <Mail size={15} />
                    </InputAdornment>
                  }
                  placeholder="User Name"
                  {...formik.getFieldProps("userName")}
                  disabled={loginLoading}
                />
                {formik.touched.email && formik.errors.email && (
                  <div className="text-danger font-small-2">
                    {formik.errors.email}
                  </div>
                )}

                <Label>User Name</Label>
              </FormGroup>
              <FormGroup className="form-label-group position-relative has-icon-left">
                <OutlinedInput
                  sx={{ border: "1px solid lightGrey" }}
                  fullWidth
                  size="small"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  {...formik.getFieldProps("password")}
                  disabled={loginLoading}
                  startAdornment={
                    <InputAdornment position="start">
                      <Lock size={15} />
                    </InputAdornment>
                  }
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => {
                          setShowPassword((p) => !p);
                        }}
                        // onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                />
                {formik.touched.password && formik.errors.password && (
                  <div className="text-danger font-small-2">
                    {formik.errors.password}
                  </div>
                )}
                {/* <div className="form-control-position">
                </div> */}
                <Label>Password</Label>
              </FormGroup>
              {/* <FormGroup className="d-flex justify-content-between align-items-center">
                <Checkbox
                  color="primary"
                  icon={<Check className="vx-icon" size={16} />}
                  label="Remember me"
                  defaultChecked={false}
                /> */}
                {/* <div className="float-right">
                  <Link to="/pages/forgot-password">Forgot Password?</Link>
                </div> */}
              {/* </FormGroup> */}
              
              <div className="d-flex w-100">
                <Button
                  color="primary"
                  type="submit"
                  disabled={loginLoading}
                  fullWidth
                  variant="contained"
                >
                  {loginLoading ? (
                    <>
                      <Spinner color="white" size="sm" />
                      <span className="ml-50">Login</span>
                    </>
                  ) : (
                    <span className="ml-50">Login</span>
                  )}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
        {loginError?.response && (
          <div className="mt-1 text-center text-white bg-danger p-1">
            <span>{`${loginError?.response?.data?.message}`}</span>
          </div>
        )}
      </CardBody>
    </React.Fragment>
  );
};

export default LoginForm;
