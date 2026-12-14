export function hasSavedSession() {
  return Boolean(
    localStorage.getItem('token') || sessionStorage.getItem('token'),
  )
}

export function saveUserSession(user, token, rememberMe) {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('userInfo')

  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem('token', token)
  storage.setItem(
    'userInfo',
    JSON.stringify({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || '',
    }),
  )
}

export function getSavedUser() {
  const savedUser =
    localStorage.getItem('userInfo') || sessionStorage.getItem('userInfo')

  return savedUser ? JSON.parse(savedUser) : null
}

export function clearUserSession() {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('userInfo')
}
