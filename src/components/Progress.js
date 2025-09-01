import React from 'react'

export default function Progress({index, numberOfQuestions, points, totalSumOfPossiblePoints, answer}) {
  return (
    <header className="progress">
        <progress max={numberOfQuestions} value ={answer !== null ? index +1 :index }></progress>
        <p><strong>{index+1}</strong>/{numberOfQuestions}</p>
        <p>
            <strong>{points}/{totalSumOfPossiblePoints}</strong>
        </p>
    </header>
  )
}
