export function formatMessageTime( time : string ) {
  return new Date(time).toLocaleTimeString('pt-br', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}
