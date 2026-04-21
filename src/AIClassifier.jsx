import {useState,useRef} from 'react';
import * as mobilenet from '@tensorflow-models/mobilenet';
import * as tf from '@tensorflow/tfjs';
import Webcam from 'react-webcam';

const AIClassifier = () => {
    const webcamRef = useRef(null)
    const [prediction,setPrediction] = useState("")
    const [loading,setLoading] = useState(false)

    const capture = async () =>{
        setLoading(true)
        const model = await mobilenet.load()
        const imageSrc = webcamRef.current.getScreenshot();
        const img = new Image()
        img.src = imageSrc
        img.onload = async () =>{
            const predictions = await model.classify(img)
            setPrediction(
                `${predictions[0].className} (${(predictions[0].probability * 100).toFixed(2)}%)`
            )
            setLoading(false)
        }
    }

  return (
    <div>
      <Webcam ref={webcamRef} screenshotFormat='image/jpeg' width={350} /><br/>
      <button onClick={capture}>Detect Object</button>

      {loading && <h3>Analyzing Object...</h3>}
      {prediction && <h2>Prediction: {prediction}</h2>}
    </div>
  )
}

export default AIClassifier
