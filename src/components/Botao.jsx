function Botao({ onClick, children, type = 'button', className = '' }) {
  return (
    <button type={type} onClick={onClick} className={`meu-botao ${className}`}>
      {children}
    </button>
  )
}

export default Botao
