const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET /todos - 모든 할 일 조회
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    console.error('할 일 조회 오류:', error);
    res.status(500).json({
      success: false,
      message: '할 일 조회 중 오류가 발생했습니다',
      error: error.message
    });
  }
});

// GET /todos/:id - 특정 할 일 조회
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할 일을 찾을 수 없습니다'
      });
    }

    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('할 일 조회 오류:', error);
    res.status(500).json({
      success: false,
      message: '할 일 조회 중 오류가 발생했습니다',
      error: error.message
    });
  }
});

// POST /todos - 할 일 생성
router.post('/', async (req, res) => {
  try {
    const { title, description, priority, dueDate, tags } = req.body;

    // 필수 필드 검증
    if (!title) {
      return res.status(400).json({
        success: false,
        message: '할 일 제목은 필수입니다'
      });
    }

    // 새로운 할 일 생성
    const todo = new Todo({
      title,
      description,
      priority,
      dueDate,
      tags
    });

    // 데이터베이스에 저장
    await todo.save();

    res.status(201).json({
      success: true,
      message: '할 일이 생성되었습니다',
      data: todo
    });
  } catch (error) {
    console.error('할 일 생성 오류:', error);
    res.status(500).json({
      success: false,
      message: '할 일 생성 중 오류가 발생했습니다',
      error: error.message
    });
  }
});

// DELETE /todos/:id - 할 일 삭제
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할 일을 찾을 수 없습니다'
      });
    }

    res.status(200).json({
      success: true,
      message: '할 일이 삭제되었습니다',
      data: todo
    });
  } catch (error) {
    console.error('할 일 삭제 오류:', error);
    res.status(500).json({
      success: false,
      message: '할 일 삭제 중 오류가 발생했습니다',
      error: error.message
    });
  }
});

module.exports = router;

