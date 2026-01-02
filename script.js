function _defineProperty(obj, key, value) {if (key in obj) {Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true });} else {obj[key] = value;}return obj;}class Snowflake extends React.Component {
  constructor(props) {
    super(props);_defineProperty(this, "generateSnowflake",






    () => {
      const newDelay = `${(Math.random() * 16).toFixed(2)}s`;
      const newFontSize = `${Math.floor(Math.random() * 10) + 10}px`;
      this.setState({ animationDelay: newDelay, fontSize: newFontSize });
    });this.state = { animationDelay: '0s', fontSize: '10px' };this.generateSnowflake = this.generateSnowflake.bind(this);}
  componentDidMount() {
    this.generateSnowflake();
  }
  render() {
    const { animationDelay, fontSize } = this.state;
    const style = { animationDelay, fontSize };
    return /*#__PURE__*/(
      React.createElement("p", { className: "Snowflake", id: `item${this.props.id}`, style: style }, "*"));



  }}



class Snow extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      numFlakes: 200 };

  }

  render() {
    const arr = new Array(this.state.numFlakes).fill('');
    const snow = arr.map((el, i) => {
      return /*#__PURE__*/React.createElement(Snowflake, { key: i, id: i });
    });
    return /*#__PURE__*/(
      React.createElement("div", { className: "Snow" },
      snow));


  }}



//************************************
ReactDOM.render( /*#__PURE__*/
React.createElement(Snow, null),
document.getElementById('root'));