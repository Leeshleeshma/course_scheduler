import { useState } from 'react'

export default function ProfileAvatar({ user }) {
  const [imageFailed, setImageFailed] = useState(false)
  const fallbackInitial = (user.name || user.email || 'U').trim().charAt(0).toUpperCase()

  if (!user.profilePicture || imageFailed) {
    return <span>{fallbackInitial}</span>
  }

  return (
    <img
      src={user.profilePicture}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
    />
  )
}
