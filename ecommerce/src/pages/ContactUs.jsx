// ContactUs.jsx
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import './ContactUs.css';

const ContactUs = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
//  here we use EmailJS to send the form data
// Make sure to replace the placeholders with your actual EmailJS service ID, template ID, and public key   
    emailjs.sendForm(
      "service_102",     // 🔁 replace with your actual ID
      "AutoReply-102",    // 🔁 replace with your template
      form.current,
      "9v86N2LdK4ZKWmc-6"      // 🔁 replace with your EmailJS public key
    ).then(
      () => {
        alert("✅ Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        console.error("❌ Failed to send message:", error);
        alert("Failed to send message. Please try again.");
      }
    );
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-container">
        {/* Left Info Section */}
        <div className="contact-info">
          <h2>Need Help with Your Order?</h2>
          <p>We’re here to assist you with purchases, order tracking, product inquiries, and more.</p>
          <div className="info-block">
            <strong>📦 Order Help:</strong> support@myshop.com
          </div>
          <div className="info-block">
            <strong>📍 Address:</strong> Thana Malakand, KPK
          </div>
          <div className="info-block">
            <strong>⏰ Hours:</strong> Mon - Sat: 9am - 6pm
          </div>
          <div className="info-block">
            <strong>📞 Phone:</strong> +92 326814572
          </div>
        </div><form ref={form} onSubmit={sendEmail} className="contact-form">
  <h2>Send Us a Message ✉️</h2>

  {/* Match with {{name}} in template */}
  <input type="text" name="name" placeholder="Your Name" required />

  {/* Match with EmailJS default (or adjust if your template uses another name) */}
  <input type="email" name="email" placeholder="you@example.com" required />

  {/* Match with {{title}} in template */}
  <textarea name="title" placeholder="Write your message here..." rows="5" required></textarea>

  <button type="submit">🚀 Send Message</button>
</form>

      </div>
    </div>
  );
};

export default ContactUs;
// This component provides a contact form for users to send messages.



// It uses EmailJS to send the form data to a specified email address.// Make sure to replace the placeholders with your actual EmailJS service ID, template ID, and public key.
// The form includes fields for the user's name, email, and message, along with a submit button.
// The component also displays contact information on the left side for user convenience.








// // ContactUs.jsx

// import React, { useRef } from "react";
// import emailjs from "@emailjs/browser";
// import "./ContactUs.css"; // Create this CSS file

// const ContactUs = () => {
//   const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs
//       .sendForm("your_service_id", "your_template_id", form.current, "your_public_key")
//       .then(
//         () => {
//           alert("Message sent successfully ✅");
//           form.current.reset();
//         },
//         (error) => {
//           alert("Something went wrong ❌");
//           console.log(error.text);
//         }
//       );
//   };

//   return (
//     <div className="contact-container">
//       <form ref={form} onSubmit={sendEmail} className="contact-form">
//         <h2>📩 Get in Touch</h2>

//         <div className="input-group">
//           <input type="text" name="user_name" required placeholder="Your Name" />
//         </div>

//         <div className="input-group">
//           <input type="email" name="user_email" required placeholder="you@example.com" />
//         </div>

//         <div className="input-group">
//           <textarea name="message" required placeholder="Write your message..." rows="4" />
//         </div>

//         <button type="submit" className="send-btn">🚀 Send Message</button>
//       </form>
//     </div>
//   );
// };

// export default ContactUs;
