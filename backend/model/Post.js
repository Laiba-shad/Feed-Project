const mongoose = require('mongoose');

const reactionSchema = new mongoose.Schema({
  thumbsUp: { type: Number, default: 0 },
  hooray: { type: Number, default: 0 },
  heart: { type: Number, default: 0 },
  rocket: { type: Number, default: 0 },
  eyes: { type: Number, default: 0 },
  laugh: { type: Number, default: 0 },
});

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  user: { type: String, required: true },
  date: { type: Date, default: Date.now },
  reactions: { type: reactionSchema, default: () => ({}) },
  comments: { type: [String], default: [] },
});

const ReplySchema = new mongoose.Schema({
  id: String,
  reply: String,
  date: Date,
}); 

const CommentSchema = new mongoose.Schema({
  id: String,
  comment: String,
  date: Date,
  replies: [ReplySchema],
});
const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  date: Date,
  comments: [CommentSchema],
});

module.exports = mongoose.model('Post', PostSchema);
