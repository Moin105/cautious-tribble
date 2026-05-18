import React from 'react'
import { useParams } from 'react-router-dom'
import UserDetailsCard from '../Components/UserDetailsCard'

function UserDetails() {
  const { userid } = useParams();
  
  return (
    <div style={{ padding: '20px' }}>
      <UserDetailsCard userId={parseInt(userid)} />
    </div>
  )
}

export default UserDetails