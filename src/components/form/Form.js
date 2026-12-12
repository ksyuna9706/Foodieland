import "./Form.css";
import { Link } from "react-router-dom";



function Form(){
    return(
        <div className="wrap form">
            
              <h1>Deliciousness to your inbox</h1>
            <p>Imagine your daily dose of digital bills and endless notifications being interrupted by something truly mouthwatering — that is the promise of deliciousness delivered straight to your inbox.</p>
            <div className="form1">
               <form >
              <input type="text" placeholder="Your email address..."  style={{paddingLeft:'50px'}}/>
             <Link to='/contacts'><button>Subscribe</button></Link> 
            </form>  
            </div>
           
           
            
        </div>
    )
}
export default Form;