import { useState } from 'react';
import './simple_App.css';

function App() {
  const [cardList, setCardList] = useState([
    { id: 1, order: 1, text: 'CARD 1' },
    { id: 2, order: 2, text: 'CARD 2' },
    { id: 3, order: 3, text: 'CARD 3' },
    { id: 4, order: 4, text: 'CARD 4' },
  ]);

  const [currentCard, setCurrentCard] = useState(null);

  const dragStartHandler = (e, card) => {
    // console.log('drag', card);
    setCurrentCard(card);
  };
  const dragLeaveHandler = (e) => {
    // console.log('leave');
    e.target.style.background = 'white';
  };
  const dragEndHandler = (e) => {
    // console.log('end');
    e.target.style.background = 'white';
  };
  const dragOverHandler = (e) => {
    e.preventDefault();
    // console.log('over');
    e.target.style.background = 'lightgray';
  };
  const dropHandler = (e, card) => {
    e.preventDefault();
    // console.log('drop', card);
    setCardList(
      cardList.map((c) => {
        if (c.id === card.id) {
          return { ...c, order: currentCard.order };
        }
        if (c.id === currentCard.id) {
          return { ...c, order: card.order };
        }

        return c;
      })
    );

    e.target.style.background = 'white';
  };

  const compareCards = (a, b) => {
    if (a.order > b.order) {
      return 1;
    } else {
      return -1;
    }
  };

  return (
    <div className='app'>
      {cardList.sort(compareCards).map((card) => (
        <div
          key={card.id}
          // взяли карточку
          onDragStart={(e) => dragStartHandler(e, card)}
          // вышли за пределы другой карточки
          onDragLeave={(e) => dragLeaveHandler(e)}
          // отпустили перемещение
          onDragEnd={(e) => dragEndHandler(e)}
          // находимся над другим объектом
          onDragOver={(e) => dragOverHandler(e)}
          // отпустили карточку и   обрабатываем действие
          onDrop={(e) => dropHandler(e, card)}
          draggable={true}
          className='card'
        >
          {card.text}
        </div>
      ))}
    </div>
  );
}

export default App;
