import cont from './Group 13936.webp';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contacts.css';

function Contacts() {
  const [formErrors, setFormErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

   
    setFormErrors({});
   
    if (!form.checkValidity()) {
      
      Array.from(form.elements).forEach((el) => {
        if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
          el.reportValidity(); 
        }
      });
      return;
    }

    const checkbox = form.querySelector('#invalidCheck');
    if (!checkbox.checked) {
      setFormErrors(prev => ({ ...prev, terms: true }));
      alert('You must agree to the terms before submitting.');
      return;
    }

   
     
    alert('Successfully');
    form.reset();
  };

  return (
    <div className="wrap">
      <h2>Contact us</h2>
      <div className="form-contact" style={{ marginTop: '72px' }}>
        <img src={cont} alt="" />

        <form className="row g-3 needs-validation" noValidate onSubmit={handleSubmit}>
  
          <div className={`col-md-4 ${formErrors.name ? 'is-invalid' : ''}`}>
            <label htmlFor="validationCustom01" className="form-label">Name</label>
            <input type="text" className="form-control" id="validationCustom01" required />
            <div className="valid-feedback">Looks good!</div>
            <div className="invalid-feedback">Please enter your name.</div>
          </div>

          <div className={`col-md-4 ${formErrors.lastName ? 'is-invalid' : ''}`}>
            <label htmlFor="validationCustom02" className="form-label">Last name</label>
            <input type="text" className="form-control" id="validationCustom02" required />
            <div className="valid-feedback">Looks good!</div>
            <div className="invalid-feedback">Please enter your last name.</div>
          </div>

         
          <div className={`mb-3 ${formErrors.email ? 'is-invalid' : ''}`}>
            <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              id="exampleInputEmail1"
              style={{ width: '680px' }}
              required
            />
            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
            <div className="invalid-feedback">Please enter a valid email address.</div>
          </div>

          <div className={`col-md-3 ${formErrors.enquiryType ? 'is-invalid' : ''}`}>
            <label htmlFor="validationCustom04" className="form-label">Enquiry type</label>
            <select className="form-select" id="validationCustom04" required style={{ width: '680px' }}>
              <option disabled value="">Choose</option>
              <option>General</option>
              <option>Advertising</option>
              <option>Partnership</option>
              <option>Support</option>
              <option>Career</option>
              <option>Press</option>
            </select>
            <div className="invalid-feedback">Please select an enquiry type.</div>
          </div>

       
          <div className={`mb-3 ${formErrors.message ? 'is-invalid' : ''}`}>
            <label htmlFor="exampleFormControlTextarea1" className="form-label">Your Message</label>
            <textarea
              className="form-control"
              id="exampleFormControlTextarea1"
              rows={4}
              style={{ width: '680px' }}
              required
            ></textarea>
            <div className="invalid-feedback">Please write your message.</div>
          </div>

        
          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="invalidCheck"
                required
              />
              <label className="form-check-label" htmlFor="invalidCheck">
                I agree to terms and <Link to="/conditions">conditions</Link>
              </label>
              <div className="invalid-feedback">You must agree before submitting.</div>
            </div>
          </div>

          <div className="col-12">
            <button className="btn btn-primary" type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Contacts;