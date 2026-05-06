import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-black hover:bg-gray-900 text-white',
  outline: 'bg-transparent border border-gray-600 hover:border-white text-white',
}

function Button({ children, variant = 'primary', to, href, onClick, type = 'button', className = '' }) {
  const base = `px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${styles[variant]} ${className}`

  if (to) {
    return <Link to={to} className={base}>{children}</Link>
  }

  if (href) {
    return <a href={href} className={base}>{children}</a>
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  )
}

export default Button