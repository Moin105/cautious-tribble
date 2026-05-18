import React from 'react'
import TodoList from '../Components/TodoList'

function About() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>About - Redux Todo Demo</h1>
      <p>
        This page demonstrates Redux state management with a practical Todo application.
        All your todos are managed by Redux and persist in the store during the session.
      </p>
      <TodoList />
    </div>
  )
}

export default About