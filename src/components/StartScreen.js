import React from 'react'

export default function StartScreen({numberOfQuestions, dispatch}) {
  return (
    <div className='start'>
      <h2>
        Welcome to the React Quiz!
      </h2>
      <h3>{numberOfQuestions} questions to test your React Mastery</h3>
      <button onClick={() => dispatch({type: "start"})} className='btn btn-ui'>Let's Start</button>
    </div>
  )
}
