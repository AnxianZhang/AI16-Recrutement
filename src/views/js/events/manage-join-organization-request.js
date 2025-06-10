import {ApiCall} from "./api-call.js";

const JoinRequestStatus = {
    ACCEPT: 'accept',
    REJECT: 'reject',
}

const handleJoinRequest = async (joiningStatus, btn) => {
    const requestId = btn.getAttribute('data-card-id')

    if (requestId)
        await ApiCall.put(`/api/manageJoinOrganizationRequest/${requestId}/${joiningStatus}`)

    window.location.reload()
}

export const addEventToJoinOrganizationButtons = () => {
    document.querySelectorAll('button[data-open-modal=accept-join-request]').forEach(btn => {
        btn.addEventListener('click', () => handleJoinRequest(JoinRequestStatus.ACCEPT, btn))
    })

    document.querySelectorAll('button[data-open-modal=deny-join-request]').forEach(btn => {
        btn.addEventListener('click', () => handleJoinRequest(JoinRequestStatus.REJECT, btn))
    })
}

window.addEventListener('DOMContentLoaded', () => {
    addEventToJoinOrganizationButtons()
})