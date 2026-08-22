import React from 'react'
import Button from './Button'

const Main = () => {
  return (
    <>
        <div className='container'>
            <div className='p-5 text-center bg-light-dark rounded'>
                <h1 className="text-light">Stock Prediction Portal</h1>
                <p className="text-light lead">This stock prediction application leverages machine learning techniques, specifically Keras and Long Short-Term Memory (LSTM) models, integrated with the Django framework. It forecasts future stock prices by analyzing 100-day and 200-day moving averages, which are widely used technical indicators for identifying market trends and supporting stock trading and investment decisions.</p>
                <Button text="Explore Now" class="btn-info" url="/dashboard" />
            </div>
        </div>
    </>
  )
}
export default Main
