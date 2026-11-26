import useAuthStore from '../store/authState'

function Profile () {
  const { isLoggedIn } = useAuthStore()

  return <>{isLoggedIn && <h1>Profile Page</h1>}</>
}

export default Profile
