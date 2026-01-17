import { VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.js"
import { mailtrapClient, sender } from "./mailtrap.confiq.js"
import { PASSWORD_RESET_SUCCESS_TEMPLATE } from "./emailTemplates.js";
import { PASSWORD_RESET_REQUEST_TEMPLATE } from "./emailTemplates.js";

export const sendVerificationEmail = async (email, verificationToken) => {
    const recipient = [{email}]

    try {
       const response = await mailtrapClient.send({
        from:sender,
        to:recipient,
        subject:"Verify your email",
        html:VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
        category: "Email Verification"
       }) 

       console.log("Email sent sucefully", response);
       
    } catch (error) {
       console.error( `Error sending verification`, error);
    
       throw new Error(`Error sending verification email: ${error}`);
       
    }


};

export const sendWelcomeEmail = async (email,name) => {
    const recipient = [{ email }]

    try {
       const response = await mailtrapClient.send({
           from: sender,
           to: recipient,
           template_uuid:"837665c3-f0bf-42fa-b0c1-5f9aace3c550",
           template_variables: {
      "company_info_name": "UniqueTelecom",
      "name": name
    },

    });

    console.log("Welcome email sent successfully", response);
    
    } catch (error) {
       console.error(`Error sending welcome email`, error);

       throw new Error(`Error sending welcome email: ${error} `);
        
    }
};

export const sendPasswordResetEmail = async (email, resetURL) => {
      const recipient = [{ email }]
      
      try {
         const response = await mailtrapClient.send({
             from: sender,
             to: recipient,
             subject: "Password Reset Request",
             html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
             category: "Password Reset"
         });
      } catch (error) {
         console.error(`Error sending password reset email`, error);
        
         throw new Error(`Error sending password reset email: ${error} `);
      }

};

export const sendResetSuccessEmail = async (email) => {
      const recipient = [{ email }]

      try {
         const response = await mailtrapClient.send({
             from: sender,
             to: recipient,
               subject: "Password Reset Successful",
               html: PASSWORD_RESET_SUCCESS_TEMPLATE,
               category: "Password Reset"
         });

         console.log("Password reset success email sent successfully", response);
      } catch (error) {
         console.error(`Error sending password reset success email`, error);

         throw new Error(`Error sending password reset success email: ${error} `);
      }
}