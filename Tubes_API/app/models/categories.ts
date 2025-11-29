import mongoose from '#config/mongo'

const CategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    content: String,
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Category', CategorySchema)