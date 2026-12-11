import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CredentialForm from '@/components/sections/CredentialForm';
import FloatingCTA from '@/components/sections/FloatingCTA';
import GuiaCard from '@/components/guias/GuiaCard';
import AccesosRapidos from '@/components/sections/AccesosRapidos';
import { GUIAS_META, GUIAS_RECIENTES } from '@/data/guias';

/** Listado de guías (/guias). */
export default function GuiasPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const openForm = () => setIsFormOpen(true);

  useEffect(() => {
    document.title = GUIAS_META.title;
  }, []);

  return (
    <>
      <Navbar onContact={openForm} />
      <main>
        <section className="bg-white pt-28 pb-10 sm:pt-32">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <span className="eyebrow eyebrow-center mb-4">Guías Licicont</span>
            <h1 className="display-2 text-primary">Guías de contratación estatal para proveedores</h1>
            <p className="lede mt-5">
              Lo que necesitas saber para venderle al Estado en Colombia, explicado sin rodeos por Andrés Beltrán,
              asesor en licitaciones públicas.
            </p>
          </div>
        </section>
        <section className="bg-bg-alt py-12 sm:py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
            {GUIAS_RECIENTES.map((g) => (
              <GuiaCard key={g.slug} guia={g} />
            ))}
          </div>
        </section>
        <AccesosRapidos />
      </main>
      <Footer />
      <CredentialForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      <FloatingCTA onContact={openForm} />
    </>
  );
}
