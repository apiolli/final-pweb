// El token vive en localStorage; el mock y el cliente axios lo leen desde aquí.
const TOKEN_KEY = 'nodo-token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)

export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token)

export const clearToken = () => localStorage.removeItem(TOKEN_KEY)
