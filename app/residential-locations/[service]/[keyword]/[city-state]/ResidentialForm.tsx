"use client"
import { useRef, useState } from "react"

interface ResidentialFormProps {
  serviceName: string;
  city: string;
  state: string;
}

export default function ResidentialForm({ serviceName, city, state }: ResidentialFormProps) {
  const mountedAt = useRef(Date.now());
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: serviceName,
    location: city + ", " + state,
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("");
    const elapsedMs = Date.now() - mountedAt.current;
    if (elapsedMs < 5000) {
      setStatus("error");
      return;
    }
    try {
      const [emailResult, crmResult] = await Promise.allSettled([
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, elapsedMs }),
        }),
        fetch("/api/crm-lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: formData.name,
            email: formData.email,
            phone: formData.phone,
            projectType: formData.projectType,
            projectLocation: formData.location,
            projectDetails: formData.message,
          }),
        }),
      ]);

      if (crmResult.status === "rejected" || !crmResult.value.ok) {
        console.error("CRM lead POST failed:", crmResult);
      }

      if (emailResult.status === "fulfilled" && emailResult.value.ok) {
        setStatus("success");
        setFormData({ ...formData, name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        className="w-full p-3 border rounded-lg"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        className="w-full p-3 border rounded-lg"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        className="w-full p-3 border rounded-lg"
        value={formData.phone}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="projectType"
        placeholder="Project Type"
        className="w-full p-3 border rounded-lg"
        value={formData.projectType}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="location"
        placeholder="Project Location"
        className="w-full p-3 border rounded-lg"
        value={formData.location}
        onChange={handleChange}
        required
      />
      <textarea
        name="message"
        placeholder="Project Details"
        rows={4}
        className="w-full p-3 border rounded-lg"
        value={formData.message}
        onChange={handleChange}
      ></textarea>
      <button
        type="submit"
        className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
      >
        {status === "success" ? "Request Sent!" : status === "error" ? "Error. Try Again" : "Request Quote"}
      </button>
    </form>
  );
}
