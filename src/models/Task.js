/**
 * Task.js
 * Mongoose schema and model for the Task resource.
 */

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    // id: Mongoose automatically generates a unique _id (ObjectId) for every document
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot be longer than 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    dueDate: {
      type: Date,
      default: null,
    },
  },
  {
    // Automatically adds and maintains createdAt and updatedAt timestamps
    timestamps: true,
    toJSON: {
      // Expose a friendly "id" field alongside "_id" in JSON responses
      transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Task', taskSchema);
