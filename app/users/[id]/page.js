import Link from "next/link";

async function getUser(id){
    const res=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        cache:'no-cache'
    });
    if(!res.ok)
        throw new Error ('Failed to fetch user details');
    return res.json();
}

export default async function userDetailpage({params}){
    const resolvedParmas=await params;
    const user=await getUser(resolvedParmas.id);

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md max-w-2xl mx-auto">
            <Link
             href="/"
             className="block mt-6  text-blue-600 font-medium hover;underline">
                ← Back to Home
             </Link>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 text-center text-gray-400">{user.name}</h1>
            <div className="space-y-2 text-gray-700 text-sm sm:text-base">
                <p><strong>Username:</strong>{user.username}</p>
                <p><strong>Email:</strong>{user.email}</p>
                <p><strong>Address:</strong>{user.address.street},{user.address.city},{user.address.zipcode}</p>
                <p><strong>Company:</strong>{user.company.name}</p>
            </div>
        </div>
    )
}