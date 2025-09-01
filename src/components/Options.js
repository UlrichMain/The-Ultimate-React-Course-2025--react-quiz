import React from 'react'

export default function Options({ question, dispatch, answer }) {

    const hasAnswered = answer !== null;

    function setOptionClass(index)
    {
        if (hasAnswered && index === question.correctOption)
            return "correct"
        else if (hasAnswered && index !== question.correctOption)
            return "wrong"
        else
            return ""
    }

    return (
        <div className='options'>
            {question.options.map((option, index) =>
                <button
                    onClick={() => dispatch({ type: 'newAnswer', payload: index })}
                    className={`btn btn-option ${hasAnswered && index === answer ? "answer" : "" }  ${setOptionClass(index)}`}
                    key={option}
                    disabled = {hasAnswered}
                    >
                    {option}
                </button>
            )}
        </div>
    )
}