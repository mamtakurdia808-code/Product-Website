import React, { Component } from "react";

class UserChat extends Component {

  constructor(props) {

    super(props);

    this.state = {

      serverUrl: "https://chatserver.example.com",

      category: "clothes",

      isConnected: false,

      isOpen: false,

    };

  }

  componentDidMount() {

    console.log(`🔗 Connecting to chat server at ${this.state.serverUrl}...`);

    this.setState({ isConnected: true });

  }

  componentDidUpdate(prevProps, prevState) {

    if (prevState.category !== this.state.category) {

      console.log(

        `🔄 Category changed from ${prevState.category} to ${this.state.category}. Reconnecting...`

      );

    }

    if (prevState.serverUrl !== this.state.serverUrl) {

      console.log(

        `🔄 Server URL changed from ${prevState.serverUrl} to ${this.state.serverUrl}. Reconnecting...`

      );

    }

  }

  componentWillUnmount() {

    console.log("❌ Disconnecting from chat server...");

  }

  handleCategoryChange = (e) => {

    this.setState({ category: e.target.value });

  };

  handleToggleChat = () => {

    this.setState((prev) => ({ isOpen: !prev.isOpen }));

  };

  handleSendRequest = () => {

    console.log(

      `📩 Chat request sent to ${this.state.category} category via ${this.state.serverUrl}`

    );

    alert(`Chat request sent to ${this.state.category} sellers!`);

  };

  render() {

    return (

      <div className="chat-container">

        <button className="chat-button" onClick={this.handleToggleChat}>

          {this.state.isOpen ? "💬 Close Chat" : "💬 Open Chat"}

        </button>



        {this.state.isOpen && (

          <div className="chat-box">

            <h3>Marketplace Chat</h3>

            <select

              value={this.state.category}

              onChange={this.handleCategoryChange}

            >

              <option value="clothes">👚Clothes</option>

              <option value="accessories">💅Accessories</option>

              <option value="books">📚 Books</option>

            </select>

            <button className="chat-btn" onClick={this.handleSendRequest}>

              Send Chat Request

            </button>

          </div>

        )}

      </div>

    );

  }

}

export default UserChat;