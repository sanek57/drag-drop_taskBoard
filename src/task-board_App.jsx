import React, { useState } from 'react'
import './task-board_App.css'

const App = () => {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: 'Сделать',
      items: [
        { id: 1, title: 'Пойти в магазин' },
        { id: 2, title: 'Выкинуть мусор' },
      ],
    },
    {
      id: 2,
      title: 'В работе',
      items: [
        { id: 1, title: 'Код ревью' },
        { id: 2, title: 'Задачи на факториал' },
      ],
    },
    {
      id: 3,
      title: 'Сделано',
      items: [
        { id: 1, title: 'Снять видео' },
        { id: 2, title: 'Смонтировать видео' },
      ],
    },
  ])

  const [currentItem, setCurrentItem] = useState(null)
  const [currentBoard, setCurrentBoard] = useState(null)

  const dragStartHandler = (e, item, board) => {
    setCurrentItem(item)
    setCurrentBoard(board)
  }
  const dragLeaveHandler = e => {
    e.target.style.background = 'white'
    e.target.style.boxShadow = 'none'
  }
  const dragEndHandler = e => {
    e.target.style.background = 'white'
    e.target.style.boxShadow = 'none'
  }
  const dragOverHandler = e => {
    e.preventDefault()
    if (e.target.className == 'item') {
      e.target.style.boxShadow = '0px 4px 3px gray'
    }
  }
  const dropHandler = (e, item, board) => {

    e.stopPropagation()
    e.preventDefault()

    const currentIndex = currentBoard.items.indexOf(currentItem) // получаем индекс для удаления из текущего массива
    currentBoard.items.splice(currentIndex, 1) // удаляем карточку из массива
    const dropIndex = board.items.indexOf(item) // после какого помешаем карточку
    board.items.splice(dropIndex + 1, 0, currentItem) // вставляем карточку в массив

    setBoards(
      boards.map(b => {
        if (b.id === board.id) {
          return board
        }
        if (b.id === currentBoard.id) {
          return currentBoard
        }

        return b
      })
    )

    e.target.style.background = 'white'
    e.target.style.boxShadow = 'none'
  }

  const dropCardHandler = (e, board) => {
    e.stopPropagation()
    board.items.push(currentItem)

    const currentIndex = currentBoard.items.indexOf(currentItem) // получаем индекс для удаления из текущего массива
    currentBoard.items.splice(currentIndex, 1) // удаляем карточку из массива

    setBoards(
      boards.map(b => {
        if (b.id === board.id) {
          return board
        }
        if (b.id === currentBoard.id) {
          return currentBoard
        }

        return b
      })
    )
    e.target.style.background = 'white'
    e.target.style.boxShadow = 'none'
  }

  return (
    <div className='app'>
      {boards.map(board => (
        <div
          className='board'
          key={board.id}
          onDragOver={e => {
            dragOverHandler(e)
          }}
          onDrop={e => dropCardHandler(e, board)}
        >
          <div className='board_title'>{board.title}</div>
          {board.items.map(item => (
            <div
              className='item'
              draggable={true}
              key={item.id + item.title}
              // взяли карточку
              onDragStart={e => dragStartHandler(e, item, board)}
              // вышли за пределы другой карточки
              onDragLeave={e => dragLeaveHandler(e)}
              // отпустили перемещение
              onDragEnd={e => dragEndHandler(e)}
              // находимся над другим объектом
              onDragOver={e => dragOverHandler(e)}
              // отпустили карточку и   обрабатываем действие
              onDrop={e => dropHandler(e, item, board)}
            >
              {item.title}{' '}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default App

// <div className='app'>
//   <div className='board'>
//     <div className='board_title'>To Do</div>
//     <div className='item'>Go to the shop</div>
//   </div>
//   <div className='board'>
//     <div className='board_title'>In Progress</div>
//     <div className='item'>Tasks</div>
//   </div>
//   <div className='board'>
//     <div className='board_title'>Done</div>
//     <div className='item'>Eating</div>
//     <div className='item'>Eating</div>
//     <div className='item'>Eating</div>
//     <div className='item'>Eating</div>
//   </div>
// </div>
