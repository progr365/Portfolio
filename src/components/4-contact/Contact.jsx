

import { useForm, ValidationError } from '@formspree/react';
import './Contact.css'

import Lottie from "lottie-react";

import doneAnimation from  '../../animation/successfully.json';
import emailAnimation from  '../../animation/Email.json';

const Contact = () => {
    const [state, handleSubmit] = useForm("mwpnkvlo");


  return (
      <section className="contact-us" id='contact'>
      <h1 className="title">
        <span className="icon-envelope"> </span>
        Contact us
      </h1>
      <p className="sub-title">
        Contact us for more information and Get notified when I publish
        something new.
      </p>

      <div style={{justifyContent:"space-between"}} className="flex">
        <form onSubmit={handleSubmit} className="">
          <div className="flex">
            <label htmlFor="email">Email Address:</label>
            <input required autoComplete='on' type="email" name="email" id="email" />
               <ValidationError 
        prefix="Email" 
        field="email"
        errors={state.errors}
      />
          </div>

          <div className="flex" style={{marginTop: "24px"}}>
            <label htmlFor="message">Your message:</label>
            <textarea required name="message" id="message"></textarea>
                 <ValidationError 
        prefix="Message" 
        field="message"
        errors={state.errors}
      />
          </div>

          <button type="submit" disabled={state.submitting}  className="submit">
            {state.submitting ? "Submiting..." : "Submit"}
          </button>
           { state.succeeded &&(

             <p className='thanks flex'>
              <Lottie loop={false} style={{height: "40px"}} animationData={doneAnimation} />
              Your message has ben sent successfully 👌</p>  ) }
           
        </form>
        <div className=" animation">
          <Lottie className='contact' style={{height: "400px"}}  animationData={emailAnimation} />
        </div>
      </div>
    </section>
  );
};

export default Contact;