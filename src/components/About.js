import User from './User';
import UserClass from './UserClass';
import React from 'react'

class About extends React.Component {
    constructor(props) {
        super(props)
    }
    componentDidMount() {
        console.log("paremt mouting")
    }
  render () {
    return (
      <div>
        <h1>About Us</h1>
        <p>This is Namaste React Live Course Chapter 07 - Finding the Path</p>
        <User name={'raavan'} location={'pemburthy'} />
        <UserClass name={'laxman'} location={'palakurthy'} />
      </div>
    )
  }
}

export default About
