import { useNavigate } from "react-router-dom";


function Conditions(){
   
    const navigate = useNavigate();

    let goBack = () => navigate(-1);

   
    return(
        <div className="wrap conditions">
            <button className="btnCategory" onClick={goBack} style={{ marginBottom: '20px', marginLeft: '20px' }}>Go Back</button>
            <h1 style={{marginBottom:'50px'}}>
                Rules for the Processing of Personal Data
            </h1>
            <ol style={{marginLeft:'80px'}}>
                <li > <strong>Lawfulness, fairness and transparency.</strong> Personal data shall be processed lawfully, fairly and in a transparent manner in relation to the data subject. The controller must state who it is and why it processes the data, in clear and plain language, before or at the moment of collection.</li>
                <li><strong>Purpose limitation.</strong> Data are collected for specified, explicit and legitimate purposes and are not further processed in a way incompatible with those purposes. A new purpose requires a new legal basis; archiving in the public interest, scientific or historical research and statistics are not considered incompatible .</li>
                <li> <strong>Data minimisation.</strong> Only data adequate, relevant and limited to what is necessary for the declared purpose may be collected. Asking for more than the purpose requires is a violation in itself.</li>
                <li><strong>Accuracy. Personal data must be accurate and, where necessary, kept up to date.</strong> Inaccurate data must be erased or rectified without undue delay — including on the data subject's request.</li>
                <li> <strong> Storage limitation.</strong> Data are kept in a form that permits identification of the data subject no longer than is necessary for the purposes. After the period ends — deletion or anonymisation; there is no "keep just in case"</li>
                <li> <strong>Integrity and confidentiality (security).</strong>  Processing must be done with appropriate technical and organisational measures: protection against unauthorised or unlawful processing, loss, destruction and damage. Encryption in transit and at rest, access controls, regular audits and an incident-response procedure are the expected baseline.</li>
                <li> <strong>Accountability.</strong> The controller is responsible for, and must be able to demonstrate, compliance with all the above — not merely claim it. This means records of processing activities (Art. 30), documented consent, and evidence that a DPIA was run where required.</li>
                <li> <strong>Lawful basis.</strong> Processing is lawful only on one of the grounds: the data subject's consent; performance of a contract; a legal obligation; protection of vital interests; a task carried out in the public interest; or legitimate interests. Consent must be captured and demonstrable — the controller must be able to show when and how it was obtained, not just that it exists.</li>
                <li><strong>Data subject rights.</strong>  The controller must, on request: inform the subject about the processing; provide access to their data; rectify or erase ("right to be forgotten"); restrict processing; and stop dissemination of data made public by the subject at any time. Requests are answered within the statutory period (30 days under the RF law; one month under GDPR).</li>
                <li><strong>Consent for marketing.</strong>  Processing personal data for direct marketing requires the data subject's prior consent — it cannot be bundled into a general "I agree".</li>
                <li><strong>Children.</strong>  If the service is directed to children under 13 (COPPA) or under 16 (GDPR, member-state leeway): verifiable parental consent, a direct notice to the parent, age gates, and a privacy notice whose placement and content meet the specific requirements.</li>
                <li><strong>Breach notification</strong> . A personal data breach must be notified to the supervisory authority without undue delay (72 hours under GDPR); where the risk to the data subject is high, the subject is notified as well. </li>
                <li><strong>Policy publication and updates.</strong>  The privacy policy must be publicly accessible (unlimited access), state what cookies and tracking tools are used and why, how to manage them, and how material changes are communicated (notice period, e.g. 30 days, and the channel: email, in-app, website) <strong>International transfers. </strong> Transfer of personal data to third countries is allowed only with an adequate level of protection — adequacy decision, Standard Contractual Clauses, or explicit consent with the risk made clear.</li>
                <li><strong>No sale of data.</strong>  If data are not sold or shared — state it explicitly. If they are, name the categories, the purpose and the opt-out mechanism</li>
                
            </ol>
        </div>
    )
}
export default Conditions;