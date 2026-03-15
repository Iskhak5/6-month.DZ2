import { useEffect } from "react"
import { useUserStore } from "../store/userStore"
import UserCard from "../Components/UserCard/UserCard"

function UsersPage() {

    const users = useUserStore((state) => state.users)
    const fetchUsers = useUserStore((state) => state.fetchUsers)

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <div className="users-grid">
            {users.map((user) => (
                <UserCard key={user.id} user={user} />
            ))}
        </div>
    )
}

export default UsersPage