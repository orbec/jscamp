import useRouter from '../hooks/useRouter'

function Route ({ path, component: Component }) {
  const { currentPath } = useRouter()

  if (path !== currentPath) {
    return null
  }
  return <Component />
}

export default Route
