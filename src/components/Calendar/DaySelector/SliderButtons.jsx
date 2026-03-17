function SliderButtons({ direction, onClick }) {

    return (
      <button onClick={onClick}>
        {direction === "left" ? "<" : ">"}
      </button>
    );
  }
  
  export default SliderButtons;