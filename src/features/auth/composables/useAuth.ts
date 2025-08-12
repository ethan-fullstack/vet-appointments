import { useRouter } from 'vue-router'

export function useAuth() {
  const router = useRouter()

  function login(username: string, password: string): boolean {
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('token', 'mock-token')
      router.push('/dashboard')
      return true
    }
    return false
  }

  function logout() {
    localStorage.removeItem('token')
    router.push('/login')
  }

  function isAuthenticated(): boolean {
    return !!localStorage.getItem('token')
  }

  return { login, logout, isAuthenticated }
}
