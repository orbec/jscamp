import useRouter from '../hooks/useRouter'

function Link ({ href, children, ...props }) {
  const { navigateTo } = useRouter()

  const handleClick = event => {
    event.preventDefault()
    navigateTo(href)
  }

  return (
    <a href={href} {...props} onClick={handleClick}>
      {children}
    </a>
  )
}

export default Link
