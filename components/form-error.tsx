const SUPPORT_PHONE = "+91 8506070721"
const SUPPORT_PHONE_HREF = "tel:+918506070721"

interface FormErrorProps {
  message: string
}

export default function FormError({ message }: FormErrorProps) {
  if (!message) return null

  const parts = message.split(SUPPORT_PHONE)

  return (
    <p role="alert" className="text-sm text-red-600">
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 && (
            <a href={SUPPORT_PHONE_HREF} className="font-medium underline">
              {SUPPORT_PHONE}
            </a>
          )}
        </span>
      ))}
    </p>
  )
}
