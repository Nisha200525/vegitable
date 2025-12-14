import React, { useState } from "react";
import Btn from "../Btn";
import "./Contact.css";
import axios from "axios";

export default function Contact2() {
  const [info, setInfo] = useState({
    uname: "",
    uemail: "",
    usubject: "",
    umessage: "",
  });

  const [err, setErr] = useState({});

  const handleChange = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const validForm = () => {
    let filldata = {};

    if (!info.uname.trim()) filldata.uname = "Please enter your name";
    if (!info.uemail.includes("@")) 
      filldata.uemail = "Please enter a valid email";
    if (!info.usubject.trim()) filldata.usubject = "Please enter the subject";
    if (info.umessage.trim().length < 10) filldata.umessage = "Message must be at least 10 characters";

    setErr(filldata);
    return Object.keys(filldata).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validForm()) return;

    try {
      console.log("Sending Data: ", info);
      const res = await axios.post("http://localhost:7070/query", info);

      if (res.status === 200) {
        alert("Data sent successfully!");
        setInfo({ uname: "", uemail: "", usubject: "", umessage: "" });
        setErr({});
      }
    } catch (error) {
      console.error("Backend Error: ", error);
      alert("Data not sent to Backend. Check console for details.");
    }
  };

  return (
    <>
    <header className="contactimg">
      
    </header>
    <div className="content">
        <p>Address: 198 West 21th Street,<br/> Suite 721 New York NY 10016</p>
       <p>Phone: + 1235 2355 98</p>
       <p>Email: info@yoursite.com</p>
       <p>Website yoursite.com</p>
      </div>
    <section className="information">
      <div className="maps">
       <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d494424.22055867576!2d80.00255053286261!3d13.11697783016685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1763276344374!5m2!1sen!2sin" style={{width:"200%", height:"100%",style:"border:0;"}}  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <div className="formpart">
        <form onSubmit={handleSubmit}>
          <div className="inputs">
            <input type="text" name="uname" value={info.uname} onChange={handleChange} placeholder="Enter Your Name" />
            {err.uname && <p>{err.uname}</p>}
          </div>
          <div className="inputs">
            <input type="text" name="uemail" value={info.uemail} onChange={handleChange} placeholder="Enter Your Email" />
            {err.uemail && <p>{err.uemail}</p>}
          </div>
          <div className="inputs">
            <input type="text" name="usubject" value={info.usubject} onChange={handleChange} placeholder="Enter Your Subject" />
            {err.usubject && <p>{err.usubject}</p>}
          </div>
          <div className="inputs">
            <input type="text" name="umessage" value={info.umessage} onChange={handleChange} placeholder="Enter Message" />
            {err.umessage && <p>{err.umessage}</p>}
          </div>
          <Btn btn={"Send Message"} />
        </form>
      </div>
    </section>
    </>
  );
}



