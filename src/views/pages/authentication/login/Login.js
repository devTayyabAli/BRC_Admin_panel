import React from "react";
import { Card, CardHeader, CardTitle, Row, Col } from "reactstrap";
import brandImg from "../../../../assets/img/backgrounds/Logo-signup.png";
import "../../../../assets/scss/pages/authentication.scss";
import LoginForm from "./LoginForm";

const Login = () => {
  return (
    <Row className="m-0 justify-content-center">
      <Col
        sm="8"
        xl="7"
        lg="10"
        md="8"
        className="d-flex justify-content-center"
      >
        <Card className="login-card rounded-0 mb-0 w-100">
          <Row className="m-0">
            <Col
              lg="6"
              className=" bg-authentication  d-lg-flex d-none px-1 py-0"
              // style={{ background: brandImgDark }}
            >
              <img src={brandImg} alt="loginImg" width="100%" height="auto" />
            </Col>
            <Col lg="6" md="12" className="p-0">
              <Card className="rounded-0 mb-0 px-2 login-tabs-container">
                <CardHeader className="pb-1">
                  <CardTitle>
                    <h4 className="mb-0">Login</h4>
                  </CardTitle>
                </CardHeader>
                <p className="px-2 auth-title">
                  Welcome back, please login to your account.
                </p>
                <LoginForm />
              </Card>
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
};
// }
export default Login;
