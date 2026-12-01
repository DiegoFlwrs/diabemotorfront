import Image from "next/image";

export function LoginHero() {
  return (
    <aside className="login-visual">
      <Image
        src="/images/diabetes-login-side.webp"
        alt=""
        fill
        priority
        sizes="(max-width: 900px) 0px, 50vw"
        quality={70}
        className="login-visual-image"
      />
      <div className="login-visual-veil" aria-hidden="true" />

      <div className="login-visual-brand">
        <Image
          src="/images/logo-geresa.webp"
          alt="Gerencia Regional de Salud"
          width={64}
          height={64}
          priority
          className="login-visual-logo"
        />
        <div className="login-visual-brand-text">
          <p>Red de Salud de Trujillo</p>
          <span>Gerencia Regional de Salud</span>
        </div>
      </div>

      <div className="login-visual-caption" aria-hidden="true">
        <span>Seguimiento metabólico</span>
        <strong>Control clínico de diabetes tipo 2</strong>
      </div>
    </aside>
  );
}
