import Image from "next/image";
import { LoginForm } from "@/features/auth/components/login-form";
import { LoginHero } from "@/features/auth/components/login-hero";

export function LoginView() {
  return (
    <main className="login-shell">
      <section className="login-container">
        <LoginHero />

        <div className="login-panel">
          <div className="login-panel-inner">
            <header className="login-brand">
              <div className="brand-logo-wrap brand-logo-mobile">
                <Image
                  src="/images/logo-geresa.webp"
                  alt="Gerencia Regional de Salud"
                  width={56}
                  height={56}
                  priority
                  className="brand-logo"
                />
                <div className="brand-logo-text">
                  <p className="brand-network">Red de Salud de Trujillo</p>
                  <p className="brand-institution">
                    Gerencia Regional de Salud
                  </p>
                </div>
              </div>

              <h1 className="brand-name">DiabeMonitor</h1>
              <p className="brand-support">
                Plataforma institucional para el seguimiento de diabetes tipo 2,
                cobertura y toma de decisiones clínicas.
              </p>
            </header>

            <div className="login-card-heading">
              <h2>Iniciar sesión</h2>
              <p>Ingresa con tu cuenta institucional.</p>
            </div>

            <LoginForm />

            <footer className="login-footer">
              Uso interno · Personal autorizado de la Red de Salud
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
