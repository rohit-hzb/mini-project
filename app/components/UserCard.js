export default function UserCard({user}){
    return(
        <div className="border rounded-xl bg-white shadow-sm hover:shadow-md transition-transform transform hover:-translate-y-1 p-4">
            <h2 className="text-lg sm:text-xl font-semibold mb-1 text-gray-600">{user.name}</h2>
            <p className="text-gray-500 text-sm sm:text-base">{user.email}</p>
        </div>
    )
}