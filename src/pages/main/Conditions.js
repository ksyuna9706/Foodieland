function Conditions(){
    return(
        <div className="conditions">
            <h1 style={{marginBottom:'50px'}}>
                Rules for the Processing of Personal Data
            </h1>
            <ol style={{marginLeft:'80px'}}>
                <li > <strong>Lawfulness, fairness and transparency.</strong> Personal data shall be processed lawfully, fairly and in a transparent manner in relation to the data subject. The controller must state who it is and why it processes the data, in clear and plain language, before or at the moment of collection.</li>
                <li><strong>Purpose limitation.</strong> Data are collected for specified, explicit and legitimate purposes and are not further processed in a way incompatible with those purposes. A new purpose requires a new legal basis; archiving in the public interest, scientific or historical research and statistics are not considered incompatible .</li>
                <li> <strong>Data minimisation.</strong> Only data adequate, relevant and limited to what is necessary for the declared purpose may be collected. Asking for more than the purpose requires is a violation in itself.</li>
                <li>Accuracy. Personal data must be accurate and, where necessary, kept up to date. Inaccurate data must be erased or rectified without undue delay — including on the data subject's request.</li>
                <li>Storage limitation. Data are kept in a form that permits identification of the data subject no longer than is necessary for the purposes. After the period ends — deletion or anonymisation; there is no "keep just in case"</li>
                <li>Integrity and confidentiality (security). Processing must be done with appropriate technical and organisational measures: protection against unauthorised or unlawful processing, loss, destruction and damage. Encryption in transit and at rest, access controls, regular audits and an incident-response procedure are the expected baseline.</li>
                <li>Accountability. The controller is responsible for, and must be able to demonstrate, compliance with all the above — not merely claim it. This means records of processing activities (Art. 30), documented consent, and evidence that a DPIA was run where required.</li>
                <li>Lawful basis (Art. 6). Processing is lawful only on one of the grounds: the data subject's consent; performance of a contract; a legal obligation; protection of vital interests; a task carried out in the public interest; or legitimate interests. Consent must be captured and demonstrable — the controller must be able to show when and how it was obtained, not just that it exists.</li>
                
            </ol>
        </div>
    )
}
export default Conditions;