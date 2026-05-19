import { useCallback, useState } from 'react'

export function useNotifications() {
  const [notifications, setNotifications] = useState([])

  const dismissNotification = useCallback((id) => {
    setNotifications((currentNotifications) => {
      return currentNotifications.filter((notification) => notification.id !== id)
    })
  }, [])

  const notify = useCallback((notification) => {
    const id = crypto.randomUUID()

    setNotifications((currentNotifications) => [
      ...currentNotifications,
      {
        id,
        type: 'info',
        ...notification,
      },
    ])

    window.setTimeout(() => dismissNotification(id), 4200)
  }, [dismissNotification])

  return {
    dismissNotification,
    notifications,
    notify,
  }
}
