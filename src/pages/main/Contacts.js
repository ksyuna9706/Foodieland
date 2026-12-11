import cont from './Group 13936.webp'

import './Contacts.css';
import { Link } from 'react-router-dom';



function Contacts() {

    return (
        <div className="wrap">

            <h2>Contact us</h2>
            <div className="form-contact" style={{ marginTop: '72px' }}>
                <img src={cont} alt="" />

                <form className="row g-3 needs-validation" noValidate>
                    <div className="col-md-4">
                        <label htmlFor="validationCustom01" className="form-label">Name</label>
                        <input type="text" className="form-control" id="validationCustom01"  required />
                        <div className="valid-feedback">
                            Looks good!
                        </div>
                    </div>
                    <div className="col-md-4">
                        <label htmlFor="validationCustom02" className="form-label">Last name</label>
                        <input type="text" className="form-control" id="validationCustom02"  required />
                        <div className="valid-feedback">
                            Looks good!
                        </div>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" style={{ width: '680px' }} />
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>
                    <div className="col-md-3">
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
                        <div className="invalid-feedback">
                            Please select a valid state.
                        </div>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleFormControlTextarea1" className="form-label">Your Message</label>
                        <textarea className="form-control" id="exampleFormControlTextarea1" rows="2" style={{ width: '680px' }}></textarea>
                    </div>
                    <div className="col-12">
                        <div className="form-check">
                            <input className="form-check-input" type="checkbox" value="" id="invalidCheck" required />
                            <label className="form-check-label" htmlFor="invalidCheck">
                                Agree to terms and  <Link to='/conditions'>conditions</Link>
                            </label>
                            <div className="invalid-feedback">
                                You must agree before submitting.
                            </div>
                        </div>
                    </div>

                    <div className="col-12">
                        <button className="btn btn-primary" type="submit">Submit form</button>
                    </div>

                </form>



                {/* <form>
                    <div className="form-cont-1" style={{ marginLeft: '40px' }}>
                        <div className="row g-3 col-md-4">
                            <div className="col">
                                <label htmlFor="">Name</label>
                                <input type="text" className="form-control" placeholder="Name" aria-label="First name" id="validationDefault01" style={{
                                    width: '400px'
                                    , marginBottom: '24px'
                                }} />
                               
                            </div>
                            <div className="mb-3">
                                <label for="exampleInputEmail1" class="form-label">Email address</label>
                                <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                            </div>
                        </div>
                        <div className="row g-3">
                            <div className="col">
                                <input type="text" className="form-control" placeholder="Subject" aria-label="Subject" />
                            </div>
                            <div className="col">

                                <select className="form-select" aria-label="Default select example">
                                    <option >Open this select menu</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                </select>
                            </div>
                        </div>
                        <div className="mb-3" style={{ marginTop: '24px' }}>
                            <label htmlFor="exampleFormControlTextarea1" className="form-label">Messages</label>
                            <textarea className="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </div>

                </form> */}
            </div>
        </div>


    )
}
export default Contacts;