import { schedulesDay } from "./load"
import { scheduleCancel } from "../../services/schedule-cancel"

const periods = document.querySelectorAll(".period")

// Gera evento de click para cada lista (manhã, tarde e noite)
periods.forEach((period) => {
    period.addEventListener("click", async (event) => {
       if(event.target.classList.contains("cancel-icon")){
        // Obtém a li pai do elemento clicado.
            const item = event.target.closest("li")
            const { id } = item.dataset

            // Confirma que o id soi selecionado.
            if (id){
                // Confirma se o usuário quer cancelar.
                const isConfirm = confirm(
                "tem certeza que deseja cancelar o agendamento?"
            )

            if (isConfirm){
                // Faz a requisição na API para o cancelamento.
                await scheduleCancel({ id })
                schedulesDay()
            }
        }
       }
        
    })
})