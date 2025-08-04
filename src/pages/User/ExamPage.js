import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { examAPI, resultAPI, questionAPI } from "../../api/examService";
import { useAuth } from "../Auth/AuthContext";
import {
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

// Hàm lấy đáp án đúng cho một câu hỏi (dựa trên isAnswer)
function getCorrectAnswer(question) {
  if (!question || !question.options) return null;
  const correct = question.options.find(opt => opt.isAnswer === "true");
  return correct ? correct.content : null;
}

// Hàm xáo trộn mảng (Fisher-Yates shuffle)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const ExamPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  useEffect(() => {
    const loadExam = async () => {
      try {
        setLoading(true);

        // Load exam data
        const examData = await examAPI.getExamById(id);
        setExam(examData);

        // Load questions for this exam
        const questionsData = await Promise.all(
          examData.questions.map((qId) => questionAPI.getQuestionById(qId))
        );

        // Xáo trộn đáp án trong từng câu hỏi
        const questionsWithShuffledOptions = questionsData.map(q => ({
          ...q,
          options: shuffleArray(q.options)
        }));

        // Xáo trộn thứ tự câu hỏi
        const shuffledQuestions = shuffleArray(questionsWithShuffledOptions);
        setQuestions(shuffledQuestions);

        // Initialize answers array
        setAnswers(new Array(shuffledQuestions.length).fill(null));

        // Set timer
        setTimeLeft(examData.duration * 60); // convert to seconds
        setLoading(false);
      } catch (err) {
        setError("Không thể tải đề thi");
        setLoading(false);
      }
    };

    loadExam();
  }, [id]);

  useEffect(() => {
    if (timeLeft <= 0 || loading) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading]);

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    if (!currentUser) return;

    try {
      // Calculate score
      let correctCount = 0;
      questions.forEach((q, index) => {
        const correctContent = getCorrectAnswer(q);
        const selectedIndex = answers[index];
        const selectedContent = q.options && q.options[selectedIndex] ? (q.options[selectedIndex].content || q.options[selectedIndex]) : null;
        if (selectedContent === correctContent) {
          correctCount++;
        }
      });

      const score = Number(((correctCount / questions.length) * 10).toFixed(1));

      // Save result
      const resultData = {
        userId: currentUser.id,
        examId: exam.id,
        score,
        answers: answers.map((answer, index) => ({
          questionId: questions[index].id,
          selectedAnswer: answer,
        })),
        completedAt: new Date().toISOString(),
      };

      const savedResult = await resultAPI.submitResult(resultData);

      // Redirect to results page
      navigate("/results", {
        state: {
          score,
          examTitle: exam.title,
          totalQuestions: questions.length,
          correctAnswers: correctCount,
        },
      });
    } catch (err) {
      setError("Có lỗi khi nộp bài");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5 p-4 rounded shadow bg-white">
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="container my-5 bg-white min-vh-100 p-4 rounded shadow">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <Typography variant="h5" className="fw-bold">
          {exam.title}
        </Typography>
        <Typography
          variant="h6"
          className="font-monospace bg-light px-3 py-1 rounded"
        >
          {minutes.toString().padStart(2, "0")}:
          {seconds.toString().padStart(2, "0")}
        </Typography>
      </div>

      <div className="mb-4">
        <div className="d-flex justify-content-between mb-1">
          <Typography variant="body2">
            Câu {currentQuestionIndex + 1}/{questions.length}
          </Typography>
          <Typography variant="body2">
            {currentQuestionIndex + 1}/{questions.length}
          </Typography>
        </div>
        <LinearProgress
          variant="determinate"
          value={((currentQuestionIndex + 1) / questions.length) * 100}
        />
      </div>

      <Card className="mb-6 bg-white dark:bg-gray-800">
        <CardContent>
          <Typography variant="h6" className="mb-3">
            {currentQuestion.content}
          </Typography>

          <div className="d-grid gap-2">
            {currentQuestion.options.map((option, index) => (
              <Button
                key={index}
                fullWidth
                variant={
                  answers[currentQuestionIndex] === index
                    ? "contained"
                    : "outlined"
                }
                className={`text-start ${answers[currentQuestionIndex] === index ? "bg-primary bg-opacity-10" : ""}`}
                onClick={() => handleAnswerSelect(index)}
              >
                {option.content}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="d-flex justify-content-between mt-4">
        <Button
          variant="outlined"
          disabled={currentQuestionIndex === 0}
          onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
        >
          Câu trước
        </Button>

        {currentQuestionIndex < questions.length - 1 ? (
          <Button
            variant="contained"
            onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
          >
            Câu tiếp
          </Button>
        ) : (
          <span style={{ flex: 1 }} />
        )}
        {/* Nút nộp bài chỉ hiển thị bên phải */}
        <Button variant="contained" color="success" onClick={() => setShowSubmitConfirm(true)}>
          Nộp bài
        </Button>
      </div>
      {/* Modal xác nhận nộp bài */}
      <Dialog open={showSubmitConfirm} onClose={() => setShowSubmitConfirm(false)}>
        <DialogTitle>Bạn có muốn nộp bài?</DialogTitle>
        <DialogContent>
          Sau khi nộp bài, bạn sẽ không thể thay đổi đáp án.
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSubmit} color="success" variant="contained">
            Nộp bài
          </Button>
          <Button onClick={() => setShowSubmitConfirm(false)} color="error" variant="contained">
            Không
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ExamPage;
