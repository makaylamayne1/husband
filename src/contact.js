import { useState } from "react";

const API_URL = "https://sl08ll9q4d.execute-api.ca-central-1.amazonaws.com/contact";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setStatus("Sending...");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to send message.");
      }

      setStatus("Message sent successfully.");
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      setStatus(err.message || "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="container py-3">
      <div className="row">
        <div className="col-12 col-md-8 col-lg-6 mr-4">
          <div>
              <h2 className="mb-4 text-start">Contact</h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-control"
                    placeholder="Your message"
                    rows="6"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-dark"
                    disabled={sending}
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </button>
                </div>

                {status && (
                  <div
                    className={`alert mt-3 mb-0 ${
                      status.toLowerCase().includes("successfully")
                        ? "alert-success"
                        : status.toLowerCase().includes("sending")
                        ? "alert-secondary"
                        : "alert-danger"
                    }`}
                    role="alert"
                  >
                    {status}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
   
    </section>
  );
}