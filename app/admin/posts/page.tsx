import UserQuestionList from '@/components/adminComponent/UserQuestionList';
import UserQuestion from '@/lib/models/userQuestion.model';
import { connectToDatabase } from '@/lib/mongoDb/mongoose';
import React from 'react'

const fetchAllPosts = async () => {
    await connectToDatabase();
    const usersPost = await UserQuestion.find({}).lean();
    return JSON.parse(JSON.stringify(usersPost)); 
  };

const page = async() => {
    const posts = await fetchAllPosts ();
  return (
    <UserQuestionList posts={posts}/>
  )
}

export default page