export function useValidation() {
    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!email) return "El email es requerido"
        if (!regex.test(email)) return "Email inválido"
        return null
    }

    const validatePassword = (password) => {
        if (!password) return "La contraseña es requerida"
        if (password.length < 8) return "Mínimo 8 caracteres"
        if (!/[A-Z]/.test(password)) return "Debe tener al menos una mayúscula"
        if (!/[0-9]/.test(password)) return "Debe tener al menos un número"
        return null
    }

    const validateUsername = (username) => {
        if (!username) return "El usuario es requerido"
        if (username.length < 3) return "Mínimo 3 caracteres"
        if (!/^[a-zA-Z0-9_]+$/.test(username)) return "Solo letras, números y guión bajo"
        return null
    }

    return { validateEmail, validatePassword, validateUsername }
}