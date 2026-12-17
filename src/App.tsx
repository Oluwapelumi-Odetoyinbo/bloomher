import { useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { DonateModal } from "./components/DonateModal";
import { FAQ } from "./components/FAQ";
import { FieldNote } from "./components/FieldNote";
import { Footer } from "./components/Footer";
import { Founder } from "./components/Founder";
import { Giving } from "./components/Giving";
import { Hero } from "./components/Hero";
import { Involved } from "./components/Involved";
import { Marquee } from "./components/Marquee";
import { Nav } from "./components/Nav";
import { Plan } from "./components/Plan";
import { Programs } from "./components/Programs";
import { Reality } from "./components/Reality";
import { SuppliesModal } from "./components/SuppliesModal";
import { VolunteerModal } from "./components/VolunteerModal";

type ModalName = "donate" | "volunteer" | "supplies" | null;

function App() {
  const [modal, setModal] = useState<ModalName>(null);

  const closeModal = () => setModal(null);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] rounded-lg bg-ink px-4 py-3 text-sm text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Nav
        onDonate={() => setModal("donate")}
        onVolunteer={() => setModal("volunteer")}
      />

      <main id="main">
        <Hero onDonate={() => setModal("donate")} />
        <Marquee />
        <Reality />
        <About />
        <Programs />
        <FieldNote />
        <Plan />
        <Involved
          onDonate={() => setModal("donate")}
          onVolunteer={() => setModal("volunteer")}
          onSupplies={() => setModal("supplies")}
        />
        <Giving
          onDonate={() => setModal("donate")}
          onVolunteer={() => setModal("volunteer")}
        />
        <FAQ />
        <Founder />
        <Contact />
      </main>

      <Footer
        onDonate={() => setModal("donate")}
        onVolunteer={() => setModal("volunteer")}
        onSupplies={() => setModal("supplies")}
      />

      <DonateModal open={modal === "donate"} onClose={closeModal} />
      <VolunteerModal open={modal === "volunteer"} onClose={closeModal} />
      <SuppliesModal open={modal === "supplies"} onClose={closeModal} />
    </>
  );
}

export default App;
