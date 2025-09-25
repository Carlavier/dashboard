export function getCsrfToken() {
    return localStorage.getItem('csrfToken') || ''
}