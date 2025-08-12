const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: Date,
  reactions: {
    thumbsUp: Number,
    hooray: Number,
    heart: Number,
    rocket: Number,
    eyes: Number,
    laugh: Number,
  },
  comments: [
    {
      id: String,
      comment: String,
      date: Date,
      replies: [
        {
          id: String,
          reply: String,
          date: Date,
        }
      ]
    }
  ]
});

const Post = mongoose.models.Post || mongoose.model('Post', postSchema);

module.exports = Post;
