
const db = window.pevSupabase;

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("message");

        message.textContent = "Creando tu cuenta...";

        try {
            const { data, error } = await db.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        full_name: name
                    }
                }
            });

            if (error) {
                throw error;
            }

            message.textContent =
                "¡Registro realizado! Revisa tu correo para confirmar tu cuenta.";

            registerForm.reset();

        } catch (error) {
            message.textContent = "Error: " + error.message;
        }
    });
}
