import { useState, type FormEvent } from "react";
import { personalInfo } from "../data/portfolio";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject =
      formData.subject.trim() || "Contact depuis le portfolio";

    const body = `
Bonjour Hamza,

Nom : ${formData.name}
Email : ${formData.email}

Message :
${formData.message}
    `.trim();

    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen border-b border-[#303030] bg-[#1e1e1e]"
    >
        <div className="sticky top-0 z-40 bg-[#181818] shadow-md">

      {/* Tab VS Code */}
      <div className="flex h-11 items-center border-b border-[#303030] bg-[#181818]">
        <div className="flex h-full items-center gap-2 border-r border-[#303030] bg-[#1e1e1e] px-5 font-mono text-sm text-slate-300">
          <span className="font-bold text-sky-400">TSX</span>
          <span>contact.tsx</span>
          <span className="ml-3 text-slate-500">×</span>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="flex h-9 items-center gap-2 border-b border-[#303030] px-5 font-mono text-xs text-slate-500">
        <span>src</span>
        <span>›</span>
        <span>sections</span>
        <span>›</span>
        <span className="text-slate-300">contact.tsx</span>
      </div>
</div>
      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        {/* Title */}
        <div className="mb-12">
          <p className="font-mono text-sm text-[#6a9955]">
            {"// Discutons de votre prochain projet"}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Me contacter
          </h2>

          <div className="mt-4 h-[2px] w-20 bg-[#007acc]" />

          <p className="mt-5 max-w-2xl leading-8 text-slate-400">
            Je suis disponible pour des opportunités professionnelles, des
            projets Full Stack et des collaborations dans le domaine
            informatique.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          {/* Informations */}
          <div className="space-y-6">
            {/* Contact config */}
            <div className="overflow-hidden border border-[#3c3c3c] bg-[#181818]">
              <div className="flex items-center justify-between border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="font-bold text-yellow-400">JSON</span>
                  <span className="text-slate-300">contact.json</span>
                </div>

                <span className="font-mono text-xs text-slate-600">UTF-8</span>
              </div>

              <div className="overflow-x-auto p-5 font-mono text-sm leading-8">
                <p className="text-white">{"{"}</p>

                <p className="pl-5">
                  <span className="text-[#9cdcfe]">"name"</span>
                  <span className="text-white">: </span>
                  <span className="text-[#ce9178]">
                    "{personalInfo.name}"
                  </span>
                  <span className="text-white">,</span>
                </p>

                <p className="pl-5">
                  <span className="text-[#9cdcfe]">"email"</span>
                  <span className="text-white">: </span>
                  <span className="text-[#ce9178]">
                    "{personalInfo.email}"
                  </span>
                  <span className="text-white">,</span>
                </p>

                <p className="pl-5">
                  <span className="text-[#9cdcfe]">"location"</span>
                  <span className="text-white">: </span>
                  <span className="text-[#ce9178]">
                    "{personalInfo.location}"
                  </span>
                  <span className="text-white">,</span>
                </p>

                <p className="pl-5">
                  <span className="text-[#9cdcfe]">"available"</span>
                  <span className="text-white">: </span>
                  <span className="text-[#569cd6]">true</span>
                </p>

                <p className="text-white">{"}"}</p>
              </div>

              <div className="flex items-center justify-between border-t border-[#303030] bg-[#202020] px-4 py-2 font-mono text-[10px] text-slate-500">
                <span>4 properties</span>
                <span>JSON</span>
              </div>
            </div>

            {/* Email */}
            <div className="border border-[#3c3c3c] bg-[#252526] p-5">
              <p className="font-mono text-xs text-[#6a9955]">
                {"// Adresse e-mail"}
              </p>

              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-3 block break-all font-mono text-sm text-sky-400 transition hover:text-sky-300"
              >
                {personalInfo.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="mt-5 border border-[#4c4c4c] bg-[#181818] px-4 py-2 font-mono text-xs text-slate-300 transition hover:border-[#007acc] hover:text-white"
              >
                {copied ? "Email copié ✓" : "Copier l’adresse"}
              </button>
            </div>

            {/* Social links */}
            <div className="border border-[#3c3c3c] bg-[#181818] p-5">
              <p className="font-mono text-xs text-[#6a9955]">
                {"// Réseaux professionnels"}
              </p>

              <div className="mt-4 space-y-3">
                <a
                  href="https://github.com/TON-USERNAME"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-sm text-slate-300 transition hover:border-[#007acc] hover:text-white"
                >
                  <span>GitHub</span>
                  <span className="text-slate-600">↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/TON-PROFIL"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-sm text-slate-300 transition hover:border-[#007acc] hover:text-white"
                >
                  <span>LinkedIn</span>
                  <span className="text-slate-600">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="overflow-hidden border border-[#3c3c3c] bg-[#181818] shadow-xl">
            {/* Form header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="font-bold text-sky-400">TSX</span>
                <span className="text-slate-300">send-message.tsx</span>
              </div>

              <span className="font-mono text-xs text-slate-600">
                Contact Form
              </span>
            </div>

            <form onSubmit={handleSubmit} className="p-5 sm:p-8">
              <p className="mb-7 font-mono text-sm">
                <span className="text-[#569cd6]">const</span>{" "}
                <span className="text-[#4fc1ff]">message</span>{" "}
                <span className="text-white">= {"{"}</span>
              </p>

              <div className="space-y-6 border-l border-[#3c3c3c] pl-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-sm"
                  >
                    <span className="text-[#9cdcfe]">name</span>
                    <span className="text-white">:</span>
                  </label>

                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        name: event.target.value,
                      })
                    }
                    placeholder='"Votre nom"'
                    className="w-full border border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-sm text-[#ce9178] outline-none transition placeholder:text-slate-600 focus:border-[#007acc]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-sm"
                  >
                    <span className="text-[#9cdcfe]">email</span>
                    <span className="text-white">:</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        email: event.target.value,
                      })
                    }
                    placeholder='"votre@email.com"'
                    className="w-full border border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-sm text-[#ce9178] outline-none transition placeholder:text-slate-600 focus:border-[#007acc]"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block font-mono text-sm"
                  >
                    <span className="text-[#9cdcfe]">subject</span>
                    <span className="text-white">:</span>
                  </label>

                  <input
                    id="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        subject: event.target.value,
                      })
                    }
                    placeholder='"Proposition de collaboration"'
                    className="w-full border border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-sm text-[#ce9178] outline-none transition placeholder:text-slate-600 focus:border-[#007acc]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-sm"
                  >
                    <span className="text-[#9cdcfe]">content</span>
                    <span className="text-white">:</span>
                  </label>

                  <textarea
                    id="message"
                    required
                    rows={7}
                    value={formData.message}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        message: event.target.value,
                      })
                    }
                    placeholder='"Écrivez votre message ici..."'
                    className="w-full resize-y border border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-sm leading-7 text-[#ce9178] outline-none transition placeholder:text-slate-600 focus:border-[#007acc]"
                  />
                </div>
              </div>

              <p className="mt-5 font-mono text-sm text-white">{"};"}</p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="bg-[#007acc] px-6 py-3 font-mono text-sm font-semibold text-white transition hover:bg-[#1689d4]"
                >
                  Envoyer le message
                </button>

                <p className="font-mono text-xs text-slate-500">
                  Ouvre votre application e-mail
                </p>
              </div>
            </form>

            {/* Status bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#007acc] px-4 py-1.5 font-mono text-[11px] text-white">
              <span>main*</span>
              <span>Ready to send</span>
              <span>TypeScript React</span>
            </div>
          </div>
        </div>

        {/* Terminal */}
        <div className="mt-10 overflow-hidden border border-[#3c3c3c] bg-[#181818]">
          <div className="flex items-center gap-6 border-b border-[#3c3c3c] bg-[#252526] px-4 py-3 font-mono text-xs">
            <span className="border-b border-white pb-2 text-white">
              TERMINAL
            </span>

            <span className="pb-2 text-slate-500">OUTPUT</span>
            <span className="pb-2 text-slate-500">PROBLEMS</span>
          </div>

          <div className="space-y-2 p-5 font-mono text-sm">
            <p>
              <span className="text-emerald-400">hamza@portfolio</span>
              <span className="text-slate-400">:</span>
              <span className="text-sky-400">~/contact</span>
              <span className="text-slate-300">$ npm run contact</span>
            </p>

            <p className="text-emerald-400">
              ✓ Contact information loaded successfully
            </p>

            <p className="text-emerald-400">
              ✓ Email service ready
            </p>

            <p>
              <span className="text-slate-400">Status:</span>{" "}
              <span className="text-yellow-300">
                En attente de votre message
              </span>
              <span className="animate-pulse text-white"> |</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;