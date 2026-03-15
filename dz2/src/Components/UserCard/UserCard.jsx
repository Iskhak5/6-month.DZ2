import styles from "./UserCard.module.css"

function UserCard({ user }) {
    return (
        <div className={styles.card}>
            <h3>{user.name}</h3>

            <p>
                <strong>Email:</strong> {user.email}
            </p>

            <p>
                <strong>Phone:</strong> {user.phone}
            </p>

            <p>
                <strong>Website:</strong> {user.website}
            </p>
        </div>
    )
}

export default UserCard