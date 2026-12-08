import { Link } from 'react-router-dom'
import logo from '../../assets/logo-trilho-para.svg'

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 px-margin flex items-center justify-between gap-space-sm">
        <Link to="/" className="flex items-center gap-space-sm">
          <img src={logo} alt="" className="h-10 w-10" />
          <div className="flex flex-col leading-none">
            <span className="font-headline-sm text-[18px] font-extrabold text-primary tracking-tight">
              Trilho Pará
            </span>
            <div className="flex items-center gap-0.5 text-on-surface-variant mt-0.5">
              <span className="material-symbols-outlined text-[14px] text-secondary">
                location_on
              </span>
              <span className="font-body-sm text-body-sm">Marabá, PA</span>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-space-xs">
          <button
            aria-label="Notificações"
            type="button"
            className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">notifications</span>
          </button>
          <Link to="/perfil" aria-label="Perfil" className="w-11 h-11 flex items-center justify-center">
            <img
              src="/images/users/user-gustavo-borges.png"
              alt="Foto de perfil"
              className="w-8 h-8 rounded-full object-cover"
            />
          </Link>
        </div>
      </div>
    </header>
  )
}
