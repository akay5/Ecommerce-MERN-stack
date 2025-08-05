import React from "react";
import Layout from "../../components/layout/layout";
import UserMenu from "../../components/layout/UserMenu";
import { useAuth } from "../../context/auth";
const Dashboard = () => {
  const [auth] = useAuth()
  return (
    <Layout title={"Dashboard User"}>
      <div className="container-fluid p-3 m-3">
        <div className="row">
          <div className="col-md-3">
            <UserMenu />
          </div>
          <div className="col-md-9">
            <div className="card w-75 p-3">
              <h3>name : {auth?.user?.name}</h3>
              <h3>email : {auth?.user?.email}</h3>
              {/* <h3>adress : {auth?.user?.address}</h3>
              <h3>contact : {auth?.user?.phone}</h3> */}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
