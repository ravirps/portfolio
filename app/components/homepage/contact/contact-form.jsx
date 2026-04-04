"use client";
// @flow strict
import { isValidEmail } from "@/utils/check-email";
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email || !userInput.message || !userInput.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    };

    try {
      setIsLoading(true);
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/contact`,
        userInput
      );

      toast.success("Message sent successfully!");
      setUserInput({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      const raw = error?.response?.data?.message ?? error?.message;
      const message =
        typeof raw === "string" && raw.length > 0
          ? raw
          : "Failed to send message. Please try again.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    };
  };

  return (
    <div>
      <p className="mb-5 text-xl font-medium uppercase text-primary">Contact with me</p>
      <div className="max-w-3xl rounded-lg border border-border bg-card/50 p-3 text-card-foreground backdrop-blur-sm lg:p-5">
        <p className="text-sm text-muted-foreground">{"If you have any questions or concerns, please don't hesitate to contact me. I am open to any work opportunities that align with my skills and interests."}</p>
        <div className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-base text-foreground">Your Name: </label>
            <input
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground ring-0 outline-none transition-all duration-300 placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
              type="text"
              maxLength="100"
              required={true}
              onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
              onBlur={checkRequired}
              value={userInput.name}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base text-foreground">Your Email: </label>
            <input
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground ring-0 outline-none transition-all duration-300 placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
              type="email"
              maxLength="100"
              required={true}
              value={userInput.email}
              onChange={(e) => setUserInput({ ...userInput, email: e.target.value })}
              onBlur={() => {
                checkRequired();
                setError({ ...error, email: !isValidEmail(userInput.email) });
              }}
            />
            {error.email && <p className="text-sm text-red-400">Please provide a valid email!</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-base text-foreground">Your Message: </label>
            <textarea
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground ring-0 outline-none transition-all duration-300 placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring"
              maxLength="500"
              name="message"
              required={true}
              onChange={(e) => setUserInput({ ...userInput, message: e.target.value })}
              onBlur={checkRequired}
              rows="4"
              value={userInput.message}
            />
          </div>
          <div className="flex flex-col items-center gap-3">
            {error.required && <p className="text-sm text-red-400">
              All fiels are required!
            </p>}
            <button
              type="button"
              className="flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-emerald-600 px-5 py-2.5 text-center text-xs font-medium uppercase tracking-wider text-primary-foreground no-underline transition-all duration-200 ease-out hover:gap-3 hover:from-emerald-600 hover:to-primary hover:no-underline md:px-12 md:py-3 md:text-sm md:font-semibold"
              role="button"
              onClick={handleSendMail}
              disabled={isLoading}
            >
              {
                isLoading ?
                <span>Sending Message...</span>:
                <span className="flex items-center gap-1">
                  Send Message
                  <TbMailForward size={20} />
                </span>
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;