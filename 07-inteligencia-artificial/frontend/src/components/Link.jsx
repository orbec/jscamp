import { Link as RRLink } from 'react-router'

function Link ({ href, children, ...props }) {
  return (
    <RRLink to={href} {...props}>
      {children}
    </RRLink>
  )
}

export default Link
