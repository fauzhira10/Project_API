import mongoose from '#config/mongo'

const QuizSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema)
