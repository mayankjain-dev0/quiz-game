import {useState, useEffect} from "react";
import "./App.css";

function App(){
    const [screen,setScreen]=useState("home");
    const [currentQuestion,setCurrentQuestion]=useState(0);
    const [selectedOption, setSelectedOption]=useState("");
    const [score, setScore]=useState(0);
    const [questions, setQuestions]=useState([]);
    const [loading, setLoading]= useState(true);
    const [playerName, setPlayerName]= useState("");

    useEffect(()=>{
        fetch("http://localhost:5000/api/questions")
        .then((response) => response.json())
        .then((data)=>{
            setQuestions(data);
            setLoading(false);
        })
        .catch((error)=>{
            console.error("Failed to load questions:",error);
            setLoading(false);
        });
    },[]);

    const startGame=()=>{
        setCurrentQuestion(0);
        setSelectedOption("");
        setScore(0);
        setScreen("quiz");
    };

    const exitGame=()=>{
        window.close();

        setTimeout(()=>{
            alert("Thanks for playing!");
        },100);
    };

    const goHome=()=>{
        setScreen("home");
    };

    const saveScore= async (finalScore)=>{
        try{
            await fetch("http://localhost:5000/api/scores",{
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    playerName: playerName.trim(),
                    score: finalScore,
                    total: questions.length,
                }),
            });
        }catch(error){
            console.error("Failed to save score:", error);
        }
    };

    const handleNextQuestion=async ()=>{
        const currentQ =questions[currentQuestion];
        let newScore= score;

        try{
            const response= await fetch("http://localhost:5000/api/questions/check",{
                method: "POST",
                headers:{"Content-Type":"application/json"},
                body: JSON.stringify({
                    questionId: currentQ._id,
                    selectedOption: selectedOption,
                }),
            });

            const result= await response.json();

            if(result.isCorrect){
                newScore=score+1;
            }
        }catch(error){
            console.error("Failed to check answers:",error);
        }

        setScore(newScore);

        if(currentQuestion === questions.length-1){
            await saveScore(newScore);
            setScreen("result");
        }else{
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption("");
        }
    };

    if(loading){
        return (
            <div className="game-container">
                <h1>Loading questions...</h1>
            </div>
        );
    }

    if(questions.length === 0){
        return(
            <div className="game-container">
                <h1>Could not load questions. Is the server running?</h1>
            </div>
        );
    }

    if(screen==="home"){
        return (
            <div className="game-container">
                <div className="home-screen">
                    <h1>QUIZ GAME</h1>

                    <input 
                        className="name-input"
                        type="text" 
                        placeholder="Enter your name"
                        value={playerName}
                        onChange={(e)=> setPlayerName(e.target.value)}
                        maxLength={20}
                    />

                    <button onClick={startGame} disabled={!playerName.trim()}>START GAME</button>
                    <button onClick={exitGame}>EXIT</button>
                </div>
            </div>
        );
    }

    if(screen==="quiz"){
        const question= questions[currentQuestion];

        return(
            <div className="game-container">
                <div className="quiz-screen">
                    <p className="question-number">
                        Question {currentQuestion+1} of {questions.length}
                    </p>

                    <h1>{question.question}</h1>

                    <div className="option-list">
                        {question.options.map((option)=>(
                            <button 
                                key={option}
                                className={`option-button ${
                                    selectedOption === option ? "selected" : ""
                                }`}
                                onClick={()=> setSelectedOption(option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    <button
                    className="primary-button"
                    onClick={handleNextQuestion}
                    disabled={!selectedOption}
                    >
                        {currentQuestion === questions.length-1
                        ? "FINISH QUIZ" : "NEXT QUESTION"}
                    </button>

                    <button className="secondary-button" onClick={goHome}>
                        HOME
                    </button>
                </div>
            </div>
        );
    }

    return(
        <div className="game-container">
            <div className="result-screen">
                <h1>Game Over!</h1>
                <p className="score-text">
                    Your score: {score} / {questions.length}
                </p>

                <button className="primary-button" onClick={startGame}>
                    PLAY AGAIN
                </button>

                <button className="secondary-button" onClick={goHome}>
                    HOME
                </button>
            </div>
        </div>
    );
}

export default App;