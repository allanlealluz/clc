import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} CLC Store. Todos os direitos reservados.</p>
        <p>
          📍 {ENDERECO_RETIRADA_FIXO.logradouro} – {ENDERECO_RETIRADA_FIXO.cidade}
        </p>
      </div>
    </footer>
  );
}
