export function ContactForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();
    const subject = `Portfolio contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:khodorhajjmoussa@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="contact-form__field">
        <span>Name</span>
        <input name="name" required placeholder="Your name" autoComplete="name" />
      </label>
      <label className="contact-form__field">
        <span>Email</span>
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
        />
      </label>
      <label className="contact-form__field">
        <span>Message</span>
        <textarea name="message" required placeholder="How can I help?" rows={4} />
      </label>
      <button type="submit" className="contact-form__send">
        Send
      </button>
      <p className="contact-form__fallback">
        Opens your email client. If nothing happens, email{" "}
        <a href="mailto:khodorhajjmoussa@gmail.com">khodorhajjmoussa@gmail.com</a>{" "}
        directly.
      </p>
    </form>
  );
}
