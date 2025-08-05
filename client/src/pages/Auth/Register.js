import React,{useState} from "react";
import Layout from "../../components/layout/layout";
import axios from "axios"
import { useNavigate } from "react-router-dom";
import {toast} from 'react-toastify'
const Register = () => {
    const [name,setName]= useState("")
    const [email,setEmail]= useState("")
    const [password,setPassword]= useState("")
    const [phone,setPhone]= useState("")
    const [address,setAddress]= useState("")
    const [answer,setAnswer]= useState("")
    const navigate = useNavigate()

    //form function
    const handleSubmit= async (e) => {
        e.preventDefault();
        try{
            const res = await axios.post(
                '/api/v1/auth/register',
                {name,email,password,phone,address,answer}
            );
            if(res.data.success){
                toast.success(res.data.message)
                navigate('/login')
            }else{
                toast.error(res.data.message)
            }
        }catch(error){
            console.log(error)
            toast.error('Something went wrong')
        }
    }
  return (
    <Layout title={"Sign Up"}>

        <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h4 className="title">Sign Up</h4>
          <div className="mb-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-control"
              id="exampleInputname"
              placeholder="username"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              id="exampleInputEmail"
              placeholder="email"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control"
              id="exampleInputPassword1"
              placeholder="password"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="form-control"
              id="exampleInputphone"
              placeholder="phone number"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="form-control"
              id="exampleInputaddress"
              placeholder="adress"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="form-control"
              id="exampleInputanswer"
              placeholder="What is your best friend's name?"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>


      
    </Layout>
  );
};

export default Register;
