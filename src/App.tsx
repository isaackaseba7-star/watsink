import {
  Phone, Home, Wrench, AlertCircle, PhoneCall, Clock, Zap,
  DollarSign, ShieldCheck, Droplet, Search, Bath, Thermometer, Truck, CheckCircle, MapPin
} from 'lucide-react';

export default function App() {
  return (
    <div className="bg-background text-on-background font-body-md antialiased pb-24 md:pb-0 pt-16 md:pt-0 min-h-screen flex flex-col">
      <header className="fixed top-0 w-full z-10 shadow-sm bg-surface flex justify-between items-center px-margin-mobile h-16">
        <div className="flex items-center gap-2">
          <div className="bg-primary w-8 h-8 rounded shrink-0 flex items-center justify-center">
             <Wrench className="text-on-primary w-5 h-5"/>
          </div>
          <span className="font-display text-headline-md font-extrabold text-primary truncate">JC Zambia Plumbing</span>
        </div>
        <a className="hidden md:flex flex-row items-center gap-2 bg-brand-orange text-on-primary font-label-md px-4 py-2 rounded-full hover:opacity-90 transition-opacity active:scale-95 shadow-sm" href="tel:0975490261">
          <Phone className="w-[18px] h-[18px]" />
          Call Now
        </a>
      </header>

      <nav className="hidden md:flex fixed left-0 top-16 h-[calc(100vh-64px)] w-[250px] bg-surface-container flex-col py-6 px-4 shadow-[4px_0_24px_rgba(10,61,98,0.05)] z-40">
        <div className="flex flex-col gap-2">
          <a className="flex items-center gap-3 bg-tertiary-container text-on-tertiary-container rounded-lg px-4 py-3 font-label-md" href="#">
            <Home className="fill-current w-5 h-5" />
            Home
          </a>
          <a className="flex items-center gap-3 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-lg px-4 py-3 font-label-md" href="#services">
            <Wrench className="w-5 h-5" />
            Services
          </a>
          <a className="flex items-center gap-3 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-lg px-4 py-3 font-label-md" href="#emergency">
            <AlertCircle className="w-5 h-5" />
            Emergency
          </a>
          <a className="flex items-center gap-3 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-lg px-4 py-3 font-label-md" href="#contact">
            <PhoneCall className="w-5 h-5" />
            Contact
          </a>
        </div>
      </nav>

      <main className="md:ml-[250px] flex-1 flex flex-col items-center w-full">
        <section className="w-full relative min-h-[70vh] flex items-center justify-center pt-8 pb-16 px-margin-mobile md:px-margin-desktop overflow-hidden bg-surface-dim">
          <div className="absolute inset-0 bg-primary-container opacity-90 z-10"></div>
          <img alt="Hero Background" className="absolute inset-0 w-full h-full object-cover z-0 object-center" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFrsfvIjtqECXAgDVa9skIJFbYEMmA9N5WozyLG6m7o7FwhvGB8zACmHH_pt96GPGVp-Ix6Zr_K5jBi9WNPg-yCxMH0hVzBSWgI9689J_SAtODr3qhscSkHiwj_1KfRFQp6HSje9J8S55T9cW8LP6TOtG6pC4OvHFR20wml8f7sNmSq0-hj-_8Rnswm5xg3G-1CMTwwOh4_Z0O8IV-VO1lhcAFL4jYFjvjeu3kOsUwj5mI3X-UJtvZ0AQkYG0ALIL9F1iOgxzQnzk"/>
          <div className="relative z-20 w-full max-w-container-max flex flex-col items-center text-center gap-stack-md mt-8">
            <div className="bg-brand-orange text-on-primary font-label-md px-4 py-1.5 rounded-full inline-flex items-center gap-2 shadow-sm animate-pulse">
              <Clock className="w-4 h-4" />
              24/7 Emergency Service Availability
            </div>
            <h1 className="font-headline-lg-mobile md:font-display text-on-primary max-w-3xl">Fast & Reliable Plumbing Services in Lusaka</h1>
            <p className="font-body-lg text-primary-fixed-dim max-w-2xl">24/7 Emergency Plumbing – We Fix It Right the First Time</p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
              <a className="bg-brand-orange text-on-primary font-label-md text-center px-8 py-4 rounded-lg hover:opacity-90 transition-opacity active:scale-95 shadow-md flex items-center justify-center gap-2 w-full sm:w-auto" href="tel:0975490261">
                <Phone className="w-5 h-5" /> Call Now (097 5490261)
              </a>
              <a className="bg-transparent border-2 border-primary-fixed-dim text-on-primary font-label-md text-center px-8 py-4 rounded-lg hover:bg-on-primary/10 transition-colors active:scale-95 w-full sm:w-auto" href="#contact">
                Request Service
              </a>
            </div>
          </div>
        </section>

        <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop flex flex-col gap-stack-lg py-12">
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            <TrustBadge icon={<Clock />} title="24/7 Emergency" />
            <TrustBadge icon={<Zap />} title="Fast Response" />
            <TrustBadge icon={<DollarSign />} title="Affordable Pricing" />
            <TrustBadge icon={<ShieldCheck />} title="Trusted Experts" />
          </section>

          <section className="bg-surface-container rounded-2xl p-6 md:p-8 flex flex-col gap-4 text-center md:text-left border border-outline-variant/20">
            <h2 className="font-headline-md text-on-surface">Your Local Lusaka Plumbing Experts</h2>
            <p className="font-body-md text-on-surface-variant max-w-3xl">JC Zambia Mobile Plumbing Services brings top-tier, reliable plumbing solutions directly to your doorstep in Lusaka. With a commitment to quality and speed, we tackle everything from minor leaks to major installations, ensuring your home functions flawlessly.</p>
          </section>

          <section className="flex flex-col gap-stack-md w-full scroll-mt-20" id="services">
            <div className="text-center md:text-left">
              <h2 className="font-headline-md text-on-surface">Our Services</h2>
              <p className="font-body-md text-on-surface-variant mt-2">Professional solutions for every plumbing need.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceCard icon={<AlertCircle />} title="Emergency Plumbing" desc="Immediate response to critical plumbing issues, day or night." />
              <ServiceCard icon={<Wrench />} title="Pipe Repair" desc="Expert repair and replacement for damaged or burst pipes." />
              <ServiceCard icon={<Droplet />} title="Drain Cleaning" desc="Thorough clearing of stubborn blockages and slow drains." />
              <ServiceCard icon={<Search />} title="Leak Detection" desc="Advanced techniques to pinpoint hidden leaks accurately." />
              <ServiceCard icon={<Bath />} title="Bathroom Repairs" desc="Fixing toilets, taps, and showers for optimal performance." />
              <ServiceCard icon={<Thermometer />} title="Water Systems" desc="Installation and maintenance of geysers and pump systems." />
            </div>
          </section>

          <section className="w-full bg-brand-orange text-on-primary rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md scroll-mt-20" id="emergency">
            <div className="flex items-center gap-4">
              <AlertCircle className="w-8 h-8 shrink-0" />
              <h2 className="font-headline-md m-0">Need a Plumber Now? We’re Available 24/7</h2>
            </div>
            <a className="bg-on-primary text-brand-orange font-label-md px-6 py-3 rounded-lg hover:bg-surface-bright transition-colors whitespace-nowrap active:scale-95 shadow-sm" href="tel:0975490261">
              Call Emergency Line
            </a>
          </section>

          <section className="flex flex-col gap-stack-md w-full">
            <h2 className="font-headline-md text-on-surface text-center">How We Work</h2>
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative">
              <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-outline-variant -z-10"></div>
              <ProcessStep num="1" title="Call Us" desc="Describe your issue and get a quick estimate." icon={<Phone />} />
              <ProcessStep num="2" title="We Arrive" desc="Prompt arrival at your Lusaka location." icon={<Truck />} />
              <ProcessStep num="3" title="Fixed" desc="Professional repair with guaranteed satisfaction." icon={<CheckCircle />} />
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full scroll-mt-20" id="contact">
            <div className="bg-primary-container text-on-primary rounded-[16px] p-8 flex flex-col justify-center gap-4">
              <h2 className="font-headline-lg-mobile text-on-primary mb-2">Get in Touch</h2>
              <p className="font-body-md text-primary-fixed-dim">Ready to solve your plumbing problems? Contact us today.</p>
              
              <a className="flex items-center gap-4 bg-on-primary/10 p-4 rounded-xl hover:bg-on-primary/20 transition-colors mt-4" href="tel:0975490261">
                <div className="bg-brand-orange w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-on-primary w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-primary-fixed-dim">Call Us Directly</span>
                  <span className="font-label-md text-[18px]">097 5490261</span>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-on-primary/5 p-4 rounded-xl mt-2">
                <div className="bg-surface-tint w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-on-primary w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-primary-fixed-dim">Our Location</span>
                  <span className="font-label-md">Kabanana Road, Lusaka</span>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-[16px] border border-outline-variant/20 p-6 flex flex-col gap-4 shadow-[0px_4px_20px_rgba(10,61,98,0.05)]">
              <h3 className="font-headline-md text-on-surface">Request a Callback</h3>
              <form className="flex flex-col gap-4 w-full">
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-on-surface-variant">Name</label>
                  <input className="rounded-lg border-2 border-outline-variant/50 focus:border-primary focus:outline-none bg-on-primary px-3 py-2 font-body-md" placeholder="Your Name" type="text"/>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-on-surface-variant">Phone Number</label>
                  <input className="rounded-lg border-2 border-outline-variant/50 focus:border-primary focus:outline-none bg-on-primary px-3 py-2 font-body-md" placeholder="e.g. 097..." type="tel"/>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-on-surface-variant">Service Needed (Optional)</label>
                  <select className="rounded-lg border-2 border-outline-variant/50 focus:border-primary focus:outline-none bg-on-primary px-3 py-2 font-body-md text-on-surface-variant">
                    <option>Select a service</option>
                    <option>Emergency Plumbing</option>
                    <option>Pipe Repair</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <button className="mt-2 w-full bg-primary text-on-primary font-label-md py-3 rounded-lg hover:bg-primary-container transition-colors active:scale-95 shadow-sm" type="button">
                  Submit Request
                </button>
              </form>
            </div>
          </section>
        </div>

        <footer className="w-full pt-stack-lg pb-24 md:pb-8 bg-on-background dark:bg-surface-container-lowest flex flex-col items-center text-center px-margin-mobile space-y-base mt-auto">
          <div className="font-display text-headline-md text-on-primary mb-4">JC Zambia Plumbing</div>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <a className="font-label-md text-surface-variant hover:text-tertiary-fixed-dim transition-colors opacity-90 hover:opacity-100" href="#">Emergency Services</a>
            <a className="font-label-md text-surface-variant hover:text-tertiary-fixed-dim transition-colors opacity-90 hover:opacity-100" href="#">Leak Detection</a>
            <a className="font-label-md text-surface-variant hover:text-tertiary-fixed-dim transition-colors opacity-90 hover:opacity-100" href="#">Geyser Repair</a>
            <a className="font-label-md text-surface-variant hover:text-tertiary-fixed-dim transition-colors opacity-90 hover:opacity-100" href="#">Contact Us</a>
          </div>
          <div className="w-full h-px bg-outline-variant/20 max-w-container-max mb-4"></div>
          <p className="font-body-md text-surface dark:text-on-surface opacity-70">© 2024 JC Zambia Mobile Plumbing Services. Local Lusaka Experts.</p>
        </footer>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center py-2 px-4 shadow-[0px_-4px_20px_rgba(10,61,98,0.05)] bg-surface-container z-50 rounded-t-xl">
        <a className="flex flex-col items-center justify-center bg-tertiary-container text-on-tertiary-container rounded-full px-4 py-1 min-w-[64px] active:scale-90 transition-all hover:opacity-80" href="#">
          <Home className="w-5 h-5 fill-current" />
          <span className="font-label-sm text-label-sm mt-1">Home</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant min-w-[64px] active:scale-90 transition-all hover:opacity-80" href="#services">
          <Wrench className="w-5 h-5" />
          <span className="font-label-sm text-label-sm mt-1">Services</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant min-w-[64px] active:scale-90 transition-all hover:opacity-80" href="#emergency">
          <AlertCircle className="w-5 h-5" />
          <span className="font-label-sm text-label-sm mt-1">Emergency</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant min-w-[64px] active:scale-90 transition-all hover:opacity-80" href="#contact">
          <PhoneCall className="w-5 h-5" />
          <span className="font-label-sm text-label-sm mt-1">Contact</span>
        </a>
      </nav>

      <div className="md:hidden fixed bottom-20 right-4 flex flex-col gap-3 z-40">
        <a className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform" href="https://wa.me/260975490261" rel="noopener noreferrer" target="_blank">
          <PhoneCall className="w-5 h-5" />
        </a>
        <a className="w-12 h-12 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform" href="tel:0975490261">
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}

function TrustBadge({ icon, title }: { icon: React.ReactNode, title: string }) {
  return (
    <div className="bg-surface border border-outline-variant/30 rounded-xl p-4 flex flex-col items-center text-center gap-2 shadow-[0px_4px_20px_rgba(10,61,98,0.05)]">
      <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary-container">
        {icon}
      </div>
      <span className="font-label-md text-on-surface">{title}</span>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-on-primary rounded-[16px] p-6 flex flex-col gap-4 shadow-[0px_4px_20px_rgba(10,61,98,0.05)] border border-outline-variant/20 hover:shadow-md transition-shadow group cursor-pointer">
      <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary-container group-hover:bg-primary-fixed transition-colors">
        {icon}
      </div>
      <h3 className="font-headline-md text-on-surface text-[20px] leading-tight">{title}</h3>
      <p className="font-body-md text-on-surface-variant line-clamp-2 text-sm">{desc}</p>
    </div>
  );
}

function ProcessStep({ num, title, desc, icon }: { num: string, title: string, desc: string, icon: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 bg-surface p-4 rounded-xl z-10 w-full md:w-1/3">
      <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md">
        {icon}
      </div>
      <h3 className="font-label-md text-on-surface text-lg">{num}. {title}</h3>
      <p className="font-body-md text-on-surface-variant text-sm">{desc}</p>
    </div>
  );
}
