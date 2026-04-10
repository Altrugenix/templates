export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-surface-container-highest">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary text-on-primary p-12 lg:p-20 rounded-2xl relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">
                Ready to build something exceptional?
              </h2>
              <p className="text-on-primary/70 text-lg mb-8">
                Currently accepting new projects and collaboration
                opportunities.
              </p>
              <a
                href="mailto:hello@alchie.cc"
                className="inline-flex items-center gap-4 text-tertiary-fixed font-bold text-2xl hover:translate-x-2 transition-transform"
              >
                hello@alchie.cc
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
            <div>
              <form className="space-y-4">
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-primary-container border-0 border-b-2 border-outline-variant text-on-primary placeholder:text-on-primary/50 focus:ring-0 focus:border-secondary transition-colors py-4 px-0"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-primary-container border-0 border-b-2 border-outline-variant text-on-primary placeholder:text-on-primary/50 focus:ring-0 focus:border-secondary transition-colors py-4 px-0"
                  />
                  <textarea
                    placeholder="How can I help?"
                    rows={3}
                    className="w-full bg-primary-container border-0 border-b-2 border-outline-variant text-on-primary placeholder:text-on-primary/50 focus:ring-0 focus:border-secondary transition-colors py-4 px-0 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-secondary text-on-secondary py-4 rounded-lg font-bold hover:opacity-90 transition-all mt-6"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>

          {/* Decorative Background Gradients */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-tertiary-fixed/10 blur-[80px] rounded-full" />
        </div>
      </div>
    </section>
  );
}
