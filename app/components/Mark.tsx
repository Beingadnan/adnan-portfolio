/* Adnan Khan's own mark: two stacked blocks joined by a rail (a service and its queue). */
export default function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" aria-hidden="true">
      <path d="M0 0h112v112H0zM144 144h112v112H144z" fill="white" />
      <path d="M112 56h88v88h-24V80h-64z" fill="white" />
    </svg>
  );
}
