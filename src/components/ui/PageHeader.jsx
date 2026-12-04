// VIEW: Cabecera estándar de pantalla: título grande, texto de apoyo y una ilustración opcional.
export default function PageHeader({ title, lead, art, children }) {
  return (
    <header className="mb-8 grid items-end gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h1 className="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
        {children}
      </div>
      {art && <div className="hidden w-56 sm:block">{art}</div>}
    </header>
  );
}
