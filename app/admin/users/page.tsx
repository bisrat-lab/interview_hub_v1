import UserList from '@/components/adminComponent/UserList';
import User from '@/lib/models/user.model';
import { connectToDatabase } from '@/lib/mongoDb/mongoose';
import React from 'react'


const fetchUsers = async () => {
  await connectToDatabase();
  const users = await User.find({}).lean();
  return JSON.parse(JSON.stringify(users)); 
};

const UserPage = async() => {
  const users = await fetchUsers();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Users</h1>
      <UserList users={users} />
    </div>
  );
}

export default UserPage