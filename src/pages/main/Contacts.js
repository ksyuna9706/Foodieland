import cont from './Group 13936.webp'

import './Contacts.css';


function Contacts() {

    return (
        <div className="wrap">

            <h2>Contact us</h2>
            <div className="form-contact" style={{ marginTop: '72px' }}>
                <img src={cont} alt="" />

                <form class="row g-3 needs-validation" novalidate>
                    <div class="col-md-4">
                        <label for="validationCustom01" class="form-label">Name</label>
                        <input type="text" class="form-control" id="validationCustom01" value="Mark" required />
                        <div class="valid-feedback">
                            Looks good!
                        </div>
                    </div>
                    <div class="col-md-4">
                        <label for="validationCustom02" className="form-label">Last name</label>
                        <input type="text" class="form-control" id="validationCustom02" value="Otto" required />
                        <div class="valid-feedback">
                            Looks good!
                        </div>
                    </div>

                    <div class="mb-3">
                        <label for="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" style={{ width: '680px' }} />
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>
                    <div class="col-md-3">
                        <label for="validationCustom04" class="form-label">Enquiry type</label>
                        <select class="form-select" id="validationCustom04" required style={{ width: '680px' }}>
                            <option selected disabled value="">Choose...</option>
                            <option>general</option>
                            <option>advertising</option>
                            <option>partnership</option>
                            <option>support</option>
                            <option>career</option>
                            <option>press</option>
                        </select>
                        <div class="invalid-feedback">
                            Please select a valid state.
                        </div>
                    </div>
                    <div class="mb-3">
                        <label for="exampleFormControlTextarea1" class="form-label">Your Message</label>
                        <textarea class="form-control" id="exampleFormControlTextarea1" rows="2" style={{ width: '680px' }}></textarea>
                    </div>
                    <div class="col-12">
                        <div class="form-check">
                            <input class="form-check-input" type="checkbox" value="" id="invalidCheck" required />
                            <label class="form-check-label" for="invalidCheck">
                                Agree to terms and conditions
                            </label>
                            <div class="invalid-feedback">
                                You must agree before submitting.
                            </div>
                        </div>
                    </div>

                    <div class="col-12">
                        <button class="btn btn-primary" type="submit">Submit form</button>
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